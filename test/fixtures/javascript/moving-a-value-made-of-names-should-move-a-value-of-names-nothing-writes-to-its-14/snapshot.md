## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] function[13,21] *[21,22] name[22,23] ([23,24] )[24,25] {[25,26] var[26,29] name[30,31] =[31,32] !/~[32,33] name[33,34] ;[34,35] name[35,40] ;[40,41] return[41,47] name[48,49] }[49,50] var[50,53] name[54,55] =[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] name[60,61] .[61,62] name[62,66] ([66,67] )[67,68] ;[68,69] var[69,72] name[73,74] =[74,75] num[75,76] ;[76,77] return[77,83] name[84,85] .[85,86] name[86,90] ([90,91] )[91,92] .[92,93] name[93,98] }[98,99] name[99,106] .[106,107] name[107,110] ([110,111] name[111,112] ([112,113] )[113,114] )[114,115] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,99]
      body[0]: FunctionDeclaration[13,50] generator
        id: Identifier[22,23] name="i"
        body: BlockStatement[25,50]
          body[0]: VariableDeclaration[26,35] kind="var"
            declarations: VariableDeclarator[30,34]
              id: Identifier[30,31] name="n"
              init: UnaryExpression[32,34] prefix operator="!"
                argument: Identifier[33,34] name="r"
          body[1]: ExpressionStatement[35,41]
            expression: YieldExpression[35,40]
          body[2]: ReturnStatement[41,49]
            argument: Identifier[48,49] name="n"
      body[1]: VariableDeclaration[50,60] kind="var"
        declarations: VariableDeclarator[54,59]
          id: Identifier[54,55] name="t"
          init: CallExpression[56,59]
            callee: Identifier[56,57] name="i"
      body[2]: ExpressionStatement[60,69]
        expression: CallExpression[60,68]
          callee: MemberExpression[60,66]
            object: Identifier[60,61] name="t"
            property: Identifier[62,66] name="next"
      body[3]: VariableDeclaration[69,77] kind="var"
        declarations: VariableDeclarator[73,76]
          id: Identifier[73,74] name="r"
          init: Literal[75,76] value=1 raw="1"
      body[4]: ReturnStatement[77,98]
        argument: MemberExpression[84,98]
          object: CallExpression[84,92]
            callee: MemberExpression[84,90]
              object: Identifier[84,85] name="t"
              property: Identifier[86,90] name="next"
          property: Identifier[93,98] name="value"
  body[1]: ExpressionStatement[99,115]
    expression: CallExpression[99,115]
      callee: MemberExpression[99,110]
        object: Identifier[99,106] name="console"
        property: Identifier[107,110] name="log"
      arguments: CallExpression[111,114]
        callee: Identifier[111,112] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function* i() {
    var n = !r;
    yield;
    return n;
  }
  var t = i();
  t.next();
  var r = 1;
  return t.next().value;
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){function*i(){var n=!r;yield;return n}var t=i();t.next();var r=1;return t.next().value}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){function*i(){var n=!r;yield;return n}var t=i();t.next();var r=1;return t.next().value}console.log(f())
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){var t=function*(){var n=!r;return yield,n}();t.next();var r=1;return t.next().value}console.log(f());
```
