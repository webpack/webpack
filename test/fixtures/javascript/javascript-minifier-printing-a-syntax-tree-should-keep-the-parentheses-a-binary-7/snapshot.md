## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] !/~[23,24] !/~[24,25] ([25,26] !/~[26,27] ([27,28] name[28,29] +/-[29,30] name[30,31] )[31,32] )[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[13,14] name="t"
    body: BlockStatement[15,34]
      body: ReturnStatement[16,33]
        argument: UnaryExpression[23,33] prefix operator="!"
          argument: UnaryExpression[24,33] prefix operator="!"
            argument: UnaryExpression[26,32] prefix operator="!"
              argument: BinaryExpression[28,31] operator="+"
                left: Identifier[28,29] name="e"
                right: Identifier[30,31] name="t"
```

## prints {"mode":"beautify"}: code

```
function f(e, t) {
  return !!!(e + t);
}
```

## prints {"mode":"minify"}: code

```
function f(e,t){return!!!(e+t)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(e,t){return!(e+t)}
```

## prints {"mode":"copy"}: code

```
function f(e,t){return !!(!(e+t))}
```
