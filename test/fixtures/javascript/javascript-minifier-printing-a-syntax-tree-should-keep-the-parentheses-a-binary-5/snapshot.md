## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] !/~[25,26] !/~[26,27] ([27,28] name[28,29] &[29,30] num[30,31] )[31,32] ?[32,33] name[33,34] :[34,35] name[35,36] ][36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,38]
      body: ReturnStatement[18,37]
        argument: ArrayExpression[24,37]
          elements: ConditionalExpression[25,36]
            test: UnaryExpression[25,32] prefix operator="!"
              argument: UnaryExpression[26,32] prefix operator="!"
                argument: BinaryExpression[28,31] operator="&"
                  left: Identifier[28,29] name="e"
                  right: Literal[30,31] value=6 raw="6"
            consequent: Identifier[33,34] name="t"
            alternate: Identifier[35,36] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(e, t, g) {
  return [!!(e & 6) ? t : g];
}
```

## prints {"mode":"minify"}: code

```
function f(e,t,g){return[!!(e&6)?t:g]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t,g){return[e&6?t:g]}
```

## prints {"mode":"copy"}: code

```
function f(e,t,g){return[!!(e&6)?t:g]}
```
