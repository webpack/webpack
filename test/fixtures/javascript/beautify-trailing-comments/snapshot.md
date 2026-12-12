## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,24] ([24,25] name[25,38] ,[38,39] name[40,54] ,[54,55] name[56,69] )[69,70] ;[70,71] comment[72,80|74,80|72,74]// ;[82,83] comment[84,93|86,93|84,86]// return[95,101] name[102,111] ;[111,112] comment[113,122|115,122|113,115]// }[123,124] const[125,130] name[131,137] =[138,139] [[140,141] name[143,153] ,[153,154] comment[155,168|157,168|155,157]// name[170,181] ][182,183] ;[183,184] comment[185,194|187,194|185,187]// function[195,203] name[204,209] ([209,210] )[210,211] {[212,213] }[214,215] comment[216,241|218,241|216,218]// ;[242,243] comment[244,270|246,270|244,246]// export[271,277] {[278,279] name[280,285] ,[285,286] name[287,293] ,[293,294] name[295,300] }[301,302] ;[302,303] comment[304,320|306,320|304,306]// end=321
```

## parses: tree

```
Program[0,321] sourceType="module"
  body[0]: FunctionDeclaration[0,124]
    id: Identifier[9,14] name="ready"
    body: BlockStatement[17,124]
      body[0]: ExpressionStatement[20,71]
        expression: CallExpression[20,70]
          callee: Identifier[20,24] name="load"
          arguments[0]: Identifier[25,38] name="firstArgument"
          arguments[1]: Identifier[40,54] name="secondArgument"
          arguments[2]: Identifier[56,69] name="thirdArgument"
      body[1]: EmptyStatement[82,83]
      body[2]: ReturnStatement[95,112]
        argument: Identifier[102,111] name="nextValue"
  body[1]: VariableDeclaration[125,184] kind="const"
    declarations: VariableDeclarator[131,183]
      id: Identifier[131,137] name="values"
      init: ArrayExpression[140,183]
        elements[0]: Identifier[143,153] name="firstValue"
        elements[1]: Identifier[170,181] name="secondValue"
  body[2]: FunctionDeclaration[195,215]
    id: Identifier[204,209] name="empty"
    body: BlockStatement[212,215]
  body[3]: EmptyStatement[242,243]
  body[4]: ExportNamedDeclaration[271,303]
    specifiers[0]: ExportSpecifier[280,285]
      local: Identifier[280,285] name="ready"
      exported: Identifier[280,285] name="ready"
    specifiers[1]: ExportSpecifier[287,293]
      local: Identifier[287,293] name="values"
      exported: Identifier[287,293] name="values"
    specifiers[2]: ExportSpecifier[295,300]
      local: Identifier[295,300] name="empty"
      exported: Identifier[295,300] name="empty"
```

## prints {"mode":"beautify"}: code

```
function ready() {
  load(firstArgument, secondArgument, thirdArgument);
  return nextValue;
}
const values = [firstValue, secondValue];
function empty() {}
export { ready, values, empty };
```

## prints {"mode":"minify"}: code

```
function ready(){load(firstArgument,secondArgument,thirdArgument);return nextValue}const values=[firstValue,secondValue];function empty(){}export{ready,values,empty};
```

## prints {"mode":"beautify","format":{"comments":"all"},"printWidth":30}: code

```
function ready() {
  load(
    firstArgument,
    secondArgument,
    thirdArgument
  ); // first
  // second
  return nextValue; // return
}
const values =
  [
    firstValue,
    // first item
    secondValue
  ]; // values
function empty() {} // first function comment
// second function comment
export {
  ready,
  values,
  empty
}; // final comment
```

## prints {"mode":"beautify","format":{"comments":"all"},"printWidth":80}: code

```
function ready() {
  load(firstArgument, secondArgument, thirdArgument); // first
  // second
  return nextValue; // return
}
const values =
  [
    firstValue,
    // first item
    secondValue
  ]; // values
function empty() {} // first function comment
// second function comment
export { ready, values, empty }; // final comment
```

## prints {"mode":"beautify","format":{"comments":"all"},"printWidth":120}: code

```
function ready() {
  load(firstArgument, secondArgument, thirdArgument); // first
  // second
  return nextValue; // return
}
const values =
  [
    firstValue,
    // first item
    secondValue
  ]; // values
function empty() {} // first function comment
// second function comment
export { ready, values, empty }; // final comment
```

## prints {"mode":"copy"}: code

```
function ready() {
	load(firstArgument, secondArgument, thirdArgument); // first
	; // second
	return nextValue; // return
}
const values = [
	firstValue, // first item
	secondValue
]; // values
function empty() {
} // first function comment
; // second function comment
export { ready, values, empty }; // final comment

```
