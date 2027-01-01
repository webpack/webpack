## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] ...[10,13] [[13,14] name[14,15] ][15,16] )[16,17] {[17,18] }[18,19] )[19,20] ([20,21] ...[21,24] name[24,25] )[25,26] ;[26,27] ([27,28] function[28,36] ([36,37] ...[37,40] {[40,41] name[41,47] }[47,48] )[48,49] {[49,50] }[50,51] )[51,52] ([52,53] )[53,54] ;[54,55] name[55,56] =[56,57] num[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: CallExpression[0,26]
      callee: FunctionExpression[1,19]
        params: RestElement[10,16]
          argument: ArrayPattern[13,16]
            elements: Identifier[14,15] name="a"
        body: BlockStatement[17,19]
      arguments: SpreadElement[21,25]
        argument: Identifier[24,25] name="b"
  body[1]: ExpressionStatement[27,55]
    expression: CallExpression[27,54]
      callee: FunctionExpression[28,51]
        params: RestElement[37,48]
          argument: ObjectPattern[40,48]
            properties: Property[41,47] shorthand kind="init"
              key: Identifier[41,47] name="length"
              value: Identifier[41,47] name="length"
        body: BlockStatement[49,51]
  body[2]: ExpressionStatement[55,58]
    expression: AssignmentExpression[55,58] operator="="
      left: Identifier[55,56] name="x"
      right: Literal[57,58] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(function (...[a]) {})(...b);
(function (...{ length }) {})();
x = 1;
```

## prints {"mode":"minify"}: code

```
(function(...[a]){})(...b);(function(...{length}){})();x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
(function(...[n]){})(...b);(function(...{length:n}){})();x=1;
```

## prints {"mode":"copy"}: code

```
(function(...[a]){})(...b);(function(...{length}){})();x=1
```
