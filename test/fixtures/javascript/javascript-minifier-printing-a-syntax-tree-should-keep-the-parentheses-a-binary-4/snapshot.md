## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] !/~[25,26] !/~[26,27] !/~[27,28] ([28,29] name[29,30] &[30,31] num[31,32] )[32,33] ?[33,34] name[34,35] :[35,36] name[36,37] ][37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,39]
      body: ReturnStatement[18,38]
        argument: ArrayExpression[24,38]
          elements: ConditionalExpression[25,37]
            test: UnaryExpression[25,33] prefix operator="!"
              argument: UnaryExpression[26,33] prefix operator="!"
                argument: UnaryExpression[27,33] prefix operator="!"
                  argument: BinaryExpression[29,32] operator="&"
                    left: Identifier[29,30] name="e"
                    right: Literal[31,32] value=6 raw="6"
            consequent: Identifier[34,35] name="t"
            alternate: Identifier[36,37] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(e, t, g) {
  return [!!!(e & 6) ? t : g];
}
```

## prints {"mode":"minify"}: code

```
function f(e,t,g){return[!!!(e&6)?t:g]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t,g){return[e&6?g:t]}
```

## prints {"mode":"copy"}: code

```
function f(e,t,g){return[!!!(e&6)?t:g]}
```
