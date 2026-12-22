## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] ([13,14] )[14,15] =>[15,17] {[17,18] return[18,24] [[24,25] {[25,26] name[26,31] :[31,32] num[32,33] }[33,34] ][34,35] [[35,36] num[36,37] ][37,38] }[38,39] )[39,40] ([40,41] )[41,42] .[42,43] name[43,48] ,[48,49] ([49,50] ([50,51] )[51,52] =>[52,54] {[54,55] return[55,61] [[61,62] {[62,63] name[63,68] :[68,69] num[69,70] }[70,71] ][71,72] [[72,73] num[73,74] ][74,75] .[75,76] name[76,83] }[83,84] )[84,85] ([85,86] )[86,87] )[87,88] ;[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: ExpressionStatement[0,89]
    expression: CallExpression[0,88]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: MemberExpression[12,48]
        object: CallExpression[12,42]
          callee: ArrowFunctionExpression[13,39]
            body: BlockStatement[17,39]
              body: ReturnStatement[18,38]
                argument: MemberExpression[24,38] computed
                  object: ArrayExpression[24,35]
                    elements: ObjectExpression[25,34]
                      properties: Property[26,33] kind="init"
                        key: Identifier[26,31] name="value"
                        value: Literal[32,33] value=1 raw="1"
                  property: Literal[36,37] value=0 raw="0"
        property: Identifier[43,48] name="value"
      arguments[1]: CallExpression[49,87]
        callee: ArrowFunctionExpression[50,84]
          body: BlockStatement[54,84]
            body: ReturnStatement[55,83]
              argument: MemberExpression[61,83]
                object: MemberExpression[61,75] computed
                  object: ArrayExpression[61,72]
                    elements: ObjectExpression[62,71]
                      properties: Property[63,70] kind="init"
                        key: Identifier[63,68] name="value"
                        value: Literal[69,70] value=1 raw="1"
                  property: Literal[73,74] value=0 raw="0"
                property: Identifier[76,83] name="missing"
```

## prints {"mode":"beautify"}: code

```
console.log(
  (() => [{ value: 1 }][0])().value,
  (() => [{ value: 1 }][0].missing)()
);
```

## prints {"mode":"minify"}: code

```
console.log((()=>[{value:1}][0])().value,(()=>[{value:1}][0].missing)());
```

## prints {"mode":"copy"}: code

```
console.log((()=>{return[{value:1}][0]})().value,(()=>{return[{value:1}][0].missing})());
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
console.log({value:1}.value,{value:1}.missing);
```
