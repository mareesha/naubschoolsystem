#!/usr/bin/env python3
"""
Test script for the Student Management System API
"""

import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_api():
    print("Testing Student Management System API...")
    print("=" * 50)
    
    # Test 1: Get all students (should have existing data)
    print("1. Testing GET /api/students/")
    try:
        response = requests.get(f"{BASE_URL}/students/")
        print(f"   Status: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"   Error: {e}")
    
    print()
    
    # Test 2: Create a new student with different matric number
    print("2. Testing POST /api/students/")
    student_data = {
        "matric_no": "SEN/25U/5001",
        "name": "Jane Smith",
        "department": "Computer Science",
        "course": "Data Science"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/students/",
            json=student_data,
            headers={'Content-Type': 'application/json'}
        )
        print(f"   Status: {response.status_code}")
        print(f"   Response: {response.json()}")
        
        if response.status_code == 201:
            student_id = response.json()['id']
            print(f"   Created student with ID: {student_id}")
            
            # Test 3: Get the specific student
            print("\n3. Testing GET /api/students/{id}/")
            response = requests.get(f"{BASE_URL}/students/{student_id}/")
            print(f"   Status: {response.status_code}")
            print(f"   Response: {response.json()}")
            
            # Test 4: Update the student
            print("\n4. Testing PUT /api/students/{id}/")
            update_data = {
                "matric_no": "SEN/25U/5001",
                "name": "Jane Johnson",
                "department": "Computer Science",
                "course": "Data Science"
            }
            response = requests.put(
                f"{BASE_URL}/students/{student_id}/",
                json=update_data,
                headers={'Content-Type': 'application/json'}
            )
            print(f"   Status: {response.status_code}")
            print(f"   Response: {response.json()}")
            
            # Test 5: Delete the student
            print("\n5. Testing DELETE /api/students/{id}/")
            response = requests.delete(f"{BASE_URL}/students/{student_id}/")
            print(f"   Status: {response.status_code}")
            
    except Exception as e:
        print(f"   Error: {e}")
    
    print("\n" + "=" * 50)
    print("API testing completed!")

if __name__ == "__main__":
    test_api()
