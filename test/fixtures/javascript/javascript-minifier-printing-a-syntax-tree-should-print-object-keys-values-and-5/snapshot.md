## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,23] ([23,24] {[24,25] [[25,26] name[26,34] ][34,35] :[35,36] num[36,37] ,[37,38] [[39,40] name[40,43] ][43,44] :[44,45] num[45,46] }[46,47] )[47,48] .[48,49] name[49,53] ([53,54] )[54,55] )[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: ExpressionStatement[0,56]
    expression: CallExpression[0,56]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,55]
        callee: MemberExpression[12,53]
          object: CallExpression[12,48]
            callee: MemberExpression[12,23]
              object: Identifier[12,18] name="Object"
              property: Identifier[19,23] name="keys"
            arguments: ObjectExpression[24,47]
              properties[0]: Property[25,37] computed kind="init"
                key: Identifier[26,34] name="Infinity"
                value: Literal[36,37] value=1 raw="1"
              properties[1]: Property[39,46] computed kind="init"
                key: Identifier[40,43] name="NaN"
                value: Literal[45,46] value=2 raw="2"
          property: Identifier[49,53] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log(Object.keys({ [Infinity]: 1, [NaN]: 2 }).join());
```

## prints {"mode":"minify"}: code

```
console.log(Object.keys({[Infinity]:1,[NaN]:2}).join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("Infinity,NaN");
```

## prints {"mode":"copy"}: code

```
console.log(Object.keys({[Infinity]:1, [NaN]:2}).join())
```
