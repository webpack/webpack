## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] return[19,25] num[26,27] ;[27,28] }[29,30] function[31,39] name[40,47] ([47,48] )[48,49] {[50,51] return[53,59] num[60,61] ;[61,62] }[63,64] var[65,68] name[69,80] =[81,82] num[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,13] name="kept"
    body: BlockStatement[16,30]
      body: ReturnStatement[19,28]
        argument: Literal[26,27] value=1 raw="1"
  body[1]: FunctionDeclaration[31,64]
    id: Identifier[40,47] name="dropped"
    body: BlockStatement[50,64]
      body: ReturnStatement[53,62]
        argument: Literal[60,61] value=2 raw="2"
  body[2]: VariableDeclaration[65,85] kind="var"
    declarations: VariableDeclarator[69,84]
      id: Identifier[69,80] name="alsoDropped"
      init: Literal[83,84] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function kept() {
  return 1;
}
function dropped() {
  return 2;
}
var alsoDropped = 3;
```

## prints {"mode":"minify"}: code

```
function kept(){return 1}function dropped(){return 2}var alsoDropped=3;
```

## prints {"mode":"minify","module":false,"sourceType":"script","compress":{"toplevel":true,"topRetain":{"fixture":"keeps"}},"mangle":false}: code

```
function kept(){return 1}
```

## prints {"mode":"copy"}: code

```
function kept() {
	return 1;
}
function dropped() {
	return 2;
}
var alsoDropped = 3;

```
