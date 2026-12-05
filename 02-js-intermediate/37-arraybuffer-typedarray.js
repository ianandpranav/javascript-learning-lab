
// 1. Create ArrayBuffer

const buffer = new ArrayBuffer(16);

console.log("ArrayBuffer:", buffer);
console.log("Buffer Size:", buffer.byteLength);


// 2. Create Uint8Array

const numbers = new Uint8Array(4);

numbers[0] = 10;
numbers[1] = 20;
numbers[2] = 30;
numbers[3] = 40;

console.log("Uint8Array:", numbers);


// 3. Read ArrayBuffer Data

const buffer2 = new ArrayBuffer(4);

const view = new Uint8Array(buffer2);

view[0] = 100;
view[1] = 150;
view[2] = 200;
view[3] = 255;

console.log("Binary Data:", view);


// 4. Different TypedArrays

const int8 = new Int8Array([10, 20, 30]);

const uint8 = new Uint8Array([100, 150, 200]);

const int16 = new Int16Array([1000, 2000, 3000]);

const uint16 = new Uint16Array([4000, 5000, 6000]);

const int32 = new Int32Array([100000, 200000]);

const float32 = new Float32Array([1.5, 2.5, 3.5]);

const float64 = new Float64Array([10.25, 20.75]);

console.log(int8);
console.log(uint8);
console.log(int16);
console.log(uint16);
console.log(int32);
console.log(float32);
console.log(float64);


// 5. TypedArray Properties

const data = new Uint8Array([10, 20, 30, 40]);

console.log("Length:", data.length);
console.log("Byte Length:", data.byteLength);
console.log("Byte Offset:", data.byteOffset);
console.log("Buffer:", data.buffer);


// 6. TypedArray Methods

const values = new Uint8Array([10, 20, 30, 40]);

console.log("Original:", values);

values.fill(5, 1, 3);

console.log("After Fill:", values);

console.log("Index Of:", values.indexOf(30));

console.log("Includes:", values.includes(40));


// 7. Create TypedArray from Array

const normalArray = [10, 20, 30, 40];

const typedArray = new Uint8Array(normalArray);

console.log("Typed Array:", typedArray);


// 8. Convert TypedArray into Normal Array

const typedNumbers = new Uint8Array([10, 20, 30]);

const normalNumbers = Array.from(typedNumbers);

console.log("Normal Array:", normalNumbers);


// 9. DataView

const buffer3 = new ArrayBuffer(8);

const dataView = new DataView(buffer3);

dataView.setInt8(0, 100);
dataView.setInt16(1, 1000);
dataView.setFloat32(3, 25.5);

console.log("Int8:", dataView.getInt8(0));
console.log("Int16:", dataView.getInt16(1));
console.log("Float32:", dataView.getFloat32(3));


// 10. ArrayBuffer Slice

const originalBuffer = new ArrayBuffer(8);

const originalView = new Uint8Array(originalBuffer);

originalView.set([10, 20, 30, 40, 50, 60, 70, 80]);

const copiedBuffer = originalBuffer.slice(0, 4);

console.log("Original:", originalView);

console.log("Copied:", new Uint8Array(copiedBuffer));


// 11. Check TypedArray

console.log(
    "Is TypedArray:",
    ArrayBuffer.isView(typedNumbers)
);


// 12. Calculate Total

const marks = new Uint8Array([80, 90, 75, 85]);

let total = 0;

for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}

console.log("Total Marks:", total);
