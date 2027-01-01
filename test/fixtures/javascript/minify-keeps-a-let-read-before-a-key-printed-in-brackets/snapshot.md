## tokenizes: tokens

```
!/~[0,1] name[1,4] .[4,5] name[5,14] ;[14,15] name[16,19] [[19,20] void[20,24] num[25,26] ][26,27] ([27,28] )[28,29] ;[29,30] name[31,34] .[34,35] name[35,44] ;[44,45] !/~[46,47] name[47,50] .[50,51] default[51,58] ;[58,59] name[60,63] .[63,64] default[64,71] ;[71,72] name[73,76] .[76,77] name[77,80] ;[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="script"
  body[0]: ExpressionStatement[0,15]
    expression: UnaryExpression[0,14] prefix operator="!"
      argument: MemberExpression[1,14]
        object: Identifier[1,4] name="let"
        property: Identifier[5,14] name="undefined"
  body[1]: ExpressionStatement[16,30]
    expression: CallExpression[16,29]
      callee: MemberExpression[16,27] computed
        object: Identifier[16,19] name="obj"
        property: UnaryExpression[20,26] prefix operator="void"
          argument: Literal[25,26] value=0 raw="0"
  body[2]: ExpressionStatement[31,45]
    expression: MemberExpression[31,44]
      object: Identifier[31,34] name="let"
      property: Identifier[35,44] name="undefined"
  body[3]: ExpressionStatement[46,59]
    expression: UnaryExpression[46,58] prefix operator="!"
      argument: MemberExpression[47,58]
        object: Identifier[47,50] name="let"
        property: Identifier[51,58] name="default"
  body[4]: ExpressionStatement[60,72]
    expression: MemberExpression[60,71]
      object: Identifier[60,63] name="let"
      property: Identifier[64,71] name="default"
  body[5]: ExpressionStatement[73,81]
    expression: MemberExpression[73,80]
      object: Identifier[73,76] name="let"
      property: Identifier[77,80] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:1)
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
(let)[void 0];obj[void 0]();(let)[void 0];let.default;let.default;let.foo;
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"ie8":true},"sourceType":"script"}: code

```
(let)[void 0],obj[void 0](),let[void 0],let["default"],let["default"],let.foo;
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{}},"sourceType":"script"}: code

```
let.undefined,obj[void 0](),let.undefined,let.default,let.default,let.foo;
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{}},"format":{"ie8":true},"sourceType":"script"}: code

```
let.undefined,obj[void 0](),let.undefined,let["default"],let["default"],let.foo;
```
