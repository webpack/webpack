## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* ([16,17] ([17,18] )[18,19] =>[20,22] name[23,24] )[24,25] ([25,26] name[26,27] ,[27,28] name[29,30] )[30,31] ;[31,32] name[33,34] ([34,35] )[35,36] ;[36,37] comment[38,53|40,51|38,40]/* ([54,55] function[55,63] ([64,65] )[65,66] {[67,68] return[69,75] name[76,77] ;[77,78] }[79,80] )[80,81] ([81,82] name[82,83] ([83,84] )[84,85] ,[85,86] name[87,88] )[88,89] ;[89,90] comment[91,106|93,104|91,93]/* name[107,108] ([108,109] )[109,110] ([110,111] name[111,112] )[112,113] ;[113,114] ([115,116] function[116,124] ([125,126] )[126,127] {[128,129] name[130,131] ([131,132] )[132,133] ;[133,134] }[135,136] )[136,137] ([137,138] )[138,139] ;[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: ExpressionStatement[16,32]
    expression: CallExpression[16,31]
      callee: ArrowFunctionExpression[17,24] expression
        body: Identifier[23,24] name="x"
      arguments[0]: Identifier[26,27] name="y"
      arguments[1]: Identifier[29,30] name="z"
  body[1]: ExpressionStatement[33,37]
    expression: CallExpression[33,36]
      callee: Identifier[33,34] name="a"
  body[2]: ExpressionStatement[54,90]
    expression: CallExpression[54,89]
      callee: FunctionExpression[55,80]
        body: BlockStatement[67,80]
          body: ReturnStatement[69,78]
            argument: Identifier[76,77] name="x"
      arguments[0]: CallExpression[82,85]
        callee: Identifier[82,83] name="y"
      arguments[1]: Identifier[87,88] name="z"
  body[3]: ExpressionStatement[107,114]
    expression: CallExpression[107,113]
      callee: CallExpression[107,110]
        callee: Identifier[107,108] name="g"
      arguments: Identifier[111,112] name="y"
  body[4]: ExpressionStatement[115,140]
    expression: CallExpression[115,139]
      callee: FunctionExpression[116,136]
        body: BlockStatement[128,136]
          body: ExpressionStatement[130,134]
            expression: CallExpression[130,133]
              callee: Identifier[130,131] name="g"
```

## prints {"mode":"beautify"}: code

```
(() => x)(y, z);
a();
(
  function () {
    return x;
  }
)(y(), z);
g()(y);
(
  function () {
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>x)(y,z);a();(function(){return x})(y(),z);g()(y);(function(){g()})();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
y,z,a(),y(),z,y,g();
```

## prints {"mode":"copy"}: code

```
/* @__PURE__ */ (() => x)(y, z);
a();
/* @__PURE__ */ (function () { return x; })(y(), z);
/* @__PURE__ */ g()(y);
(function () { g(); })();

```
