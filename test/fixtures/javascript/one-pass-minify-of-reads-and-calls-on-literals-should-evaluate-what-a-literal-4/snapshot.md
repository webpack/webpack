## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] {[19,20] }[20,21] }[21,22] name[22,29] .[29,30] name[30,33] ([33,34] [[34,35] string[35,38|36,37]="a" ][38,39] ,[39,40] [[40,41] string[41,44|42,43]="b" ][44,45] )[45,46] ,[46,47] name[47,54] .[54,55] name[55,58] ([58,59] name[59,65] .[65,66] name[66,70] ([70,71] {[71,72] name[72,81] :[81,82] name[82,83] ([83,84] )[84,85] ,[85,86] name[86,87] :[87,88] num[88,89] }[89,90] )[90,91] ,[91,92] [[92,93] string[93,104|94,103]="__proto__" ][104,105] )[105,106] ;[106,107] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,22]
      body: ReturnStatement[13,21]
        argument: ObjectExpression[19,21]
  body[1]: ExpressionStatement[22,107]
    expression: SequenceExpression[22,106]
      expressions[0]: CallExpression[22,46]
        callee: MemberExpression[22,33]
          object: Identifier[22,29] name="console"
          property: Identifier[30,33] name="log"
        arguments[0]: ArrayExpression[34,39]
          elements: Literal[35,38] value="a" raw="\"a\""
        arguments[1]: ArrayExpression[40,45]
          elements: Literal[41,44] value="b" raw="\"b\""
      expressions[1]: CallExpression[47,106]
        callee: MemberExpression[47,58]
          object: Identifier[47,54] name="console"
          property: Identifier[55,58] name="log"
        arguments[0]: CallExpression[59,91]
          callee: MemberExpression[59,70]
            object: Identifier[59,65] name="Object"
            property: Identifier[66,70] name="keys"
          arguments: ObjectExpression[71,90]
            properties[0]: Property[72,85] kind="init"
              key: Identifier[72,81] name="__proto__"
              value: CallExpression[82,85]
                callee: Identifier[82,83] name="f"
            properties[1]: Property[86,89] kind="init"
              key: Identifier[86,87] name="c"
              value: Literal[88,89] value=3 raw="3"
        arguments[1]: ArrayExpression[92,105]
          elements: Literal[93,104] value="__proto__" raw="\"__proto__\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  return {};
}
console.log(["a"], ["b"]),
console.log(Object.keys({ __proto__: f(), c: 3 }), ["__proto__"]);
```

## prints {"mode":"minify"}: code

```
function f(){return{}}console.log(["a"],["b"]),console.log(Object.keys({__proto__:f(),c:3}),["__proto__"]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return{}}console.log(["a"],["b"]),console.log(Object.keys({__proto__:f(),c:3}),["__proto__"]);
```

## prints {"mode":"copy"}: code

```
function f(){return{}}console.log(["a"],["b"]),console.log(Object.keys({__proto__:f(),c:3}),["__proto__"]);
```
