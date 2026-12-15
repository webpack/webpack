## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] if[23,25] ([26,27] !/~[27,28] ([28,29] name[29,30] ==/!=/===/!==[31,34] name[35,44] &&[45,47] name[48,49] ==/!=/===/!==[50,53] name[54,63] )[63,64] )[64,65] {[66,67] throw[76,81] num[82,83] ;[83,84] }[89,90] }[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body: FunctionDeclaration[0,92]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,92]
      body: IfStatement[23,90]
        test: UnaryExpression[27,64] prefix operator="!"
          argument: LogicalExpression[29,63] operator="&&"
            left: BinaryExpression[29,44] operator="==="
              left: Identifier[29,30] name="a"
              right: Identifier[35,44] name="undefined"
            right: BinaryExpression[48,63] operator="==="
              left: Identifier[48,49] name="b"
              right: Identifier[54,63] name="undefined"
        consequent: BlockStatement[66,90]
          body: ThrowStatement[76,84]
            argument: Literal[82,83] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (!(a === undefined && b === undefined)) {
    throw 0;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(!(a===undefined&&b===undefined)){throw 0}}
```

## prints {"mode":"minify","ecma":2020,"mangle":false}: code

```
function f(a,b){if(a!==void 0||b!==void 0)throw 0}
```

## prints {"mode":"minify","ecma":2020,"mangle":true}: code

```
function f(n,f){if(n!==void 0||f!==void 0)throw 0}
```

## prints {"mode":"copy"}: code

```
function f(a, b) {
    if (!(a === undefined && b === undefined)) {
        throw 0;
    }
}

```
