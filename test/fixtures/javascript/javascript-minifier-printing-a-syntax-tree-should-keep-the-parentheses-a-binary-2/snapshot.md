## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] return[18,24] [[24,25] !/~[25,26] !/~[26,27] ([27,28] !/~[28,29] ([29,30] name[30,31] +/-[31,32] name[32,33] )[33,34] )[34,35] ][35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="g"
    body: BlockStatement[17,37]
      body: ReturnStatement[18,36]
        argument: ArrayExpression[24,36]
          elements: UnaryExpression[25,35] prefix operator="!"
            argument: UnaryExpression[26,35] prefix operator="!"
              argument: UnaryExpression[28,34] prefix operator="!"
                argument: BinaryExpression[30,33] operator="+"
                  left: Identifier[30,31] name="e"
                  right: Identifier[32,33] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(e, t, g) {
  return [!!!(e + t)];
}
```

## prints {"mode":"minify"}: code

```
function f(e,t,g){return[!!!(e+t)]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t,g){return[!(e+t)]}
```

## prints {"mode":"copy"}: code

```
function f(e,t,g){return[!!(!(e+t))]}
```
