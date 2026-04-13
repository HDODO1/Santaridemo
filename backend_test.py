import requests
import sys
from datetime import datetime

class SantatiFertilityAPITester:
    def __init__(self, base_url="https://santati-fertility.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, expected_count=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                try:
                    response_data = response.json()
                    print(f"✅ Passed - Status: {response.status_code}")
                    
                    # Additional validation for specific endpoints
                    if expected_count and isinstance(response_data, list):
                        if len(response_data) == expected_count:
                            print(f"   ✅ Count validation passed: {len(response_data)} items")
                        else:
                            print(f"   ⚠️  Count mismatch: expected {expected_count}, got {len(response_data)}")
                            success = False
                    
                    # Print sample data for verification
                    if isinstance(response_data, list) and len(response_data) > 0:
                        print(f"   📄 Sample item: {list(response_data[0].keys()) if isinstance(response_data[0], dict) else response_data[0]}")
                    elif isinstance(response_data, dict):
                        print(f"   📄 Response keys: {list(response_data.keys())}")
                        
                except Exception as e:
                    print(f"   ⚠️  JSON parsing error: {str(e)}")
                    print(f"   Raw response: {response.text[:200]}...")
                    
                if success:
                    self.tests_passed += 1
                else:
                    self.failed_tests.append(f"{name}: Count validation failed")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append(f"{name}: Status {response.status_code} instead of {expected_status}")

            return success, response.json() if response.status_code == 200 else {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            self.failed_tests.append(f"{name}: Request timeout")
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"❌ Failed - Connection error")
            self.failed_tests.append(f"{name}: Connection error")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append(f"{name}: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        success, response = self.run_test(
            "API Root",
            "GET",
            "",
            200
        )
        return success

    def test_reviews_endpoint(self):
        """Test reviews endpoint - should return 8 reviews"""
        success, response = self.run_test(
            "Reviews API",
            "GET", 
            "reviews",
            200,
            expected_count=8
        )
        return success

    def test_services_endpoint(self):
        """Test services endpoint - should return 6 services"""
        success, response = self.run_test(
            "Services API",
            "GET",
            "services", 
            200,
            expected_count=6
        )
        return success

    def test_locations_endpoint(self):
        """Test locations endpoint - should return 3 locations"""
        success, response = self.run_test(
            "Locations API",
            "GET",
            "locations",
            200,
            expected_count=3
        )
        return success

    def test_clinic_info_endpoint(self):
        """Test clinic info endpoint"""
        success, response = self.run_test(
            "Clinic Info API",
            "GET",
            "clinic-info",
            200
        )
        
        if success and response:
            # Validate required fields
            required_fields = ['name', 'doctor', 'phone', 'email', 'success_rate']
            missing_fields = [field for field in required_fields if field not in response]
            if missing_fields:
                print(f"   ⚠️  Missing required fields: {missing_fields}")
                self.failed_tests.append(f"Clinic Info API: Missing fields {missing_fields}")
                return False
            else:
                print(f"   ✅ All required fields present")
        
        return success

    def test_appointment_creation(self):
        """Test appointment creation endpoint"""
        test_appointment = {
            "name": f"Test Patient {datetime.now().strftime('%H%M%S')}",
            "phone": "+919876543210",
            "email": "test@example.com",
            "appointment_type": "IVF Consultation",
            "preferred_date": "2025-02-01",
            "message": "Test appointment booking"
        }
        
        success, response = self.run_test(
            "Create Appointment",
            "POST",
            "appointments",
            200,
            data=test_appointment
        )
        
        if success and response:
            if 'success' in response and response['success']:
                print(f"   ✅ Appointment created successfully")
            else:
                print(f"   ⚠️  Unexpected response format")
                self.failed_tests.append("Create Appointment: Unexpected response format")
                return False
        
        return success

def main():
    print("🏥 Starting Santati Fertility API Testing...")
    print("=" * 60)
    
    # Setup
    tester = SantatiFertilityAPITester()
    
    # Run all tests
    tests = [
        tester.test_root_endpoint,
        tester.test_reviews_endpoint,
        tester.test_services_endpoint,
        tester.test_locations_endpoint,
        tester.test_clinic_info_endpoint,
        tester.test_appointment_creation
    ]
    
    for test in tests:
        test()
    
    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 FINAL RESULTS:")
    print(f"   Tests Run: {tester.tests_run}")
    print(f"   Tests Passed: {tester.tests_passed}")
    print(f"   Tests Failed: {tester.tests_run - tester.tests_passed}")
    print(f"   Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.failed_tests:
        print(f"\n❌ FAILED TESTS:")
        for failure in tester.failed_tests:
            print(f"   - {failure}")
    else:
        print(f"\n✅ ALL TESTS PASSED!")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())