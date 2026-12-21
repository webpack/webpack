## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] num[23,24] *[24,25] ([25,26] num[26,27] ==/!=/===/!==[27,30] name[30,31] ?[31,32] name[32,36] .[36,37] name[37,40] ([40,41] name[41,42] )[42,43] :[43,44] name[44,48] .[48,49] name[49,52] ([52,53] name[53,54] )[54,55] )[55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="i"
    params[1]: Identifier[13,14] name="a"
    body: BlockStatement[15,57]
      body: ReturnStatement[16,56]
        argument: BinaryExpression[23,56] operator="*"
          left: Literal[23,24] value=3 raw="3"
          right: ConditionalExpression[26,55]
            test: BinaryExpression[26,31] operator="!=="
              left: Literal[26,27] value=0 raw="0"
              right: Identifier[30,31] name="i"
            consequent: CallExpression[32,43]
              callee: MemberExpression[32,40]
                object: Identifier[32,36] name="Math"
                property: Identifier[37,40] name="abs"
              arguments: Identifier[41,42] name="i"
            alternate: CallExpression[44,55]
              callee: MemberExpression[44,52]
                object: Identifier[44,48] name="Math"
                property: Identifier[49,52] name="abs"
              arguments: Identifier[53,54] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(i, a) {
  return 3 * (0 !== i ? Math.abs(i) : Math.abs(a));
}
```

## prints {"mode":"minify"}: code

```
function f(i,a){return 3*(0!==i?Math.abs(i):Math.abs(a))}
```

## prints {"mode":"copy"}: code

```
function f(i,a){return 3*(0!==i?Math.abs(i):Math.abs(a))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(i,a){return 3*Math.abs(i!==0?i:a)}
```
