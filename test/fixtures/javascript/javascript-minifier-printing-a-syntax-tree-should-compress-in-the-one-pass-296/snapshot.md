## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] !/~[20,21] function[21,29] ([29,30] name[30,31] )[31,32] {[32,33] return[33,39] name[40,41] .[41,42] name[42,43] &&[43,45] name[45,46] .[46,47] name[47,48] }[48,49] ([49,50] name[50,51] )[51,52] ?[52,53] name[53,54] ([54,55] )[55,56] :[56,57] name[57,58] ([58,59] )[59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="g"
    params: Identifier[11,12] name="s"
    body: BlockStatement[13,61]
      body: ReturnStatement[14,60]
        argument: ConditionalExpression[20,60]
          test: UnaryExpression[20,52] prefix operator="!"
            argument: CallExpression[21,52]
              callee: FunctionExpression[21,49]
                params: Identifier[30,31] name="s"
                body: BlockStatement[32,49]
                  body: ReturnStatement[33,48]
                    argument: LogicalExpression[40,48] operator="&&"
                      left: MemberExpression[40,43]
                        object: Identifier[40,41] name="s"
                        property: Identifier[42,43] name="a"
                      right: MemberExpression[45,48]
                        object: Identifier[45,46] name="s"
                        property: Identifier[47,48] name="b"
              arguments: Identifier[50,51] name="s"
          consequent: CallExpression[53,56]
            callee: Identifier[53,54] name="a"
          alternate: CallExpression[57,60]
            callee: Identifier[57,58] name="b"
```

## prints {"mode":"beautify"}: code

```
function g(s) {
  return !function (s) {
    return s.a && s.b;
  }(s) ? a() : b();
}
```

## prints {"mode":"minify"}: code

```
function g(s){return!function(s){return s.a&&s.b}(s)?a():b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function g(n){return n.a&&n.b?b():a()}
```

## prints {"mode":"copy"}: code

```
function g(s){return!function(s){return s.a&&s.b}(s)?a():b()}
```
