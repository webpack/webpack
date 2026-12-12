## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] !/~[23,24] !/~[24,25] !/~[25,26] ([26,27] name[27,28] &[28,29] num[29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,32]
      body: ReturnStatement[16,31]
        argument: UnaryExpression[23,31] prefix operator="!"
          argument: UnaryExpression[24,31] prefix operator="!"
            argument: UnaryExpression[25,31] prefix operator="!"
              argument: BinaryExpression[27,30] operator="&"
                left: Identifier[27,28] name="e"
                right: Literal[29,30] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function f(e, t) {
  return !!!(e & 6);
}
```

## prints {"mode":"minify"}: code

```
function f(e,t){return!!!(e&6)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t){return!(e&6)}
```

## prints {"mode":"copy"}: code

```
function f(e,t){return !!!(e&6)}
```
