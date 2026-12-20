## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] ([18,19] )[19,20] )[20,21] {[21,22] }[22,23] if[23,25] ([25,26] name[26,27] )[27,28] {[28,29] }[29,30] else[30,34] name[35,36] ([36,37] )[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,39]
      body[0]: IfStatement[14,23]
        test: CallExpression[17,20]
          callee: Identifier[17,18] name="a"
        consequent: BlockStatement[21,23]
      body[1]: IfStatement[23,38]
        test: Identifier[26,27] name="a"
        consequent: BlockStatement[28,30]
        alternate: ExpressionStatement[35,38]
          expression: CallExpression[35,38]
            callee: Identifier[35,36] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a()) {}
  if (a) {} else b();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a()){}if(a){}else b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){f(),f||b()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a()){}if(a){}else b()}
```
