## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] throw[17,22] name[23,28] comment[35,44|37,44|35,37]// .[51,52] name[52,55] ([55,56] )[56,57] ;[57,58] }[59,60] function[63,71] name[72,73] ([73,74] )[74,75] {[76,77] throw[80,85] ([86,87] name[92,95] comment[102,112|104,112|102,104]// .[119,120] name[120,123] ([123,124] )[124,125] )[128,129] ;[129,130] }[131,132] name[135,137] ([137,138] function[138,146] name[147,148] ([148,149] )[149,150] {[151,152] throw[155,160] ([161,162] name[167,170] comment[177,187|179,187|177,179]// .[194,195] name[195,198] ([198,199] )[199,200] )[203,204] ;[204,205] }[206,207] )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="x"
    body: BlockStatement[13,60]
      body: ThrowStatement[17,58]
        argument: CallExpression[23,57]
          callee: MemberExpression[23,55]
            object: Identifier[23,28] name="func2"
            property: Identifier[52,55] name="bar"
  body[1]: FunctionDeclaration[63,132]
    id: Identifier[72,73] name="f"
    body: BlockStatement[76,132]
      body: ThrowStatement[80,130]
        argument: CallExpression[92,125]
          callee: MemberExpression[92,123]
            object: Identifier[92,95] name="foo"
            property: Identifier[120,123] name="bar"
  body[2]: ExpressionStatement[135,209]
    expression: CallExpression[135,208]
      callee: Identifier[135,137] name="fn"
      arguments: FunctionExpression[138,207]
        id: Identifier[147,148] name="f"
        body: BlockStatement[151,207]
          body: ThrowStatement[155,205]
            argument: CallExpression[167,200]
              callee: MemberExpression[167,198]
                object: Identifier[167,170] name="foo"
                property: Identifier[195,198] name="bar"
```

## prints {"mode":"beautify"}: code

```
function x() {
  throw func2.bar();
}
function f() {
  throw foo.bar();
}
fn(
  function f() {
    throw foo.bar();
  }
);
```

## prints {"mode":"minify"}: code

```
function x(){throw func2.bar()}function f(){throw foo.bar()}fn(function f(){throw foo.bar()});
```

## prints {"mode":"copy"}: code

```
function x() {
  throw func2
      //comment
      .bar();
}
 
function f() {
  throw (
    foo
      // comment
      .bar()
  );
}
 
fn(function f() {
  throw (
    foo
      // comment
      .bar()
  );
});

```
