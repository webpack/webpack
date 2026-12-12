## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] {[31,32] name[33,38] :[38,39] name[40,45] }[46,47] ;[47,48] }[49,50] name[51,58] .[58,59] name[59,62] ([62,63] name[63,67] ([67,68] num[68,69] )[69,70] ,[70,71] name[72,76] ([76,77] string[77,80|78,79]="a" )[80,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,13] name="wrap"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,50]
      body: ReturnStatement[24,48]
        argument: ObjectExpression[31,47]
          properties: Property[33,45] kind="init"
            key: Identifier[33,38] name="value"
            value: Identifier[40,45] name="value"
  body[1]: ExpressionStatement[51,83]
    expression: CallExpression[51,82]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments[0]: CallExpression[63,70]
        callee: Identifier[63,67] name="wrap"
        arguments: Literal[68,69] value=1 raw="1"
      arguments[1]: CallExpression[72,81]
        callee: Identifier[72,76] name="wrap"
        arguments: Literal[77,80] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
function wrap(value) {
  return { value: value };
}
console.log(wrap(1), wrap("a"));
```

## prints {"mode":"minify"}: code

```
function wrap(value){return{value:value}}console.log(wrap(1),wrap("a"));
```

## prints {"mode":"minify","compress":{},"ecma":5,"mangle":false}: code

```
function wrap(value){return{value:value}}console.log(wrap(1),wrap("a"));
```

## prints {"mode":"minify","compress":{},"ecma":2015,"mangle":false}: code

```
function wrap(value){return{value}}console.log(wrap(1),wrap(`a`));
```

## prints {"mode":"copy"}: code

```
function wrap(value) {
	return { value: value };
}
console.log(wrap(1), wrap("a"));

```
