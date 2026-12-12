## tokenizes: tokens

```
name[0,1] ([1,2] function[2,10] ([11,12] )[12,13] {[14,15] new[16,19] ([20,21] class[21,26] name[27,28] {[29,30] name[31,32] ([32,33] )[33,34] {[35,36] name[37,38] =[39,40] num[41,42] ;[42,43] }[44,45] }[46,47] )[47,48] ([48,49] )[49,50] .[50,51] name[51,52] ([52,53] )[53,54] ;[54,55] }[56,57] )[57,58] ;[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ExpressionStatement[0,59]
    expression: CallExpression[0,58]
      callee: Identifier[0,1] name="t"
      arguments: FunctionExpression[2,57]
        body: BlockStatement[14,57]
          body: ExpressionStatement[16,55]
            expression: CallExpression[16,54]
              callee: MemberExpression[16,52]
                object: NewExpression[16,50]
                  callee: ClassExpression[21,47]
                    id: Identifier[27,28] name="C"
                    body: ClassBody[29,47]
                      body: MethodDefinition[31,45] kind="method"
                        key: Identifier[31,32] name="m"
                        value: FunctionExpression[32,45]
                          body: BlockStatement[35,45]
                            body: ExpressionStatement[37,43]
                              expression: AssignmentExpression[37,42] operator="="
                                left: Identifier[37,38] name="C"
                                right: Literal[41,42] value=1 raw="1"
                property: Identifier[51,52] name="m"
```

## prints {"mode":"beautify"}: code

```
t(
  function() {
    (
      new class C {
        m() {
          C = 1;
        }
      }
    ).m();
  }
);
```

## prints {"mode":"minify"}: code

```
t(function(){(new class C{m(){C=1}}).m()});
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
t(function(){(new class n{m(){n=1}}).m()});
```

## prints {"mode":"copy"}: code

```
t(function () { new (class C { m() { C = 1; } })().m(); });
```
