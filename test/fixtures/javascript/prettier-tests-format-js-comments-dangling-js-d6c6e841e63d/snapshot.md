## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] comment[9,23|11,21|9,11]/* }[23,24] ;[24,25] var[26,29] name[30,31] =[32,33] {[34,35] comment[38,49|40,49|38,40]// }[50,51] ;[51,52] var[53,56] name[57,58] =[59,60] [[61,62] comment[62,76|64,74|62,64]/* ][76,77] ;[77,78] function[79,87] name[88,89] ([89,90] )[90,91] {[92,93] comment[96,110|98,108|96,98]/* }[111,112] new[113,116] name[117,122] ([122,123] comment[123,137|125,135|123,125]/* )[137,138] ;[138,139] name[140,145] ([145,146] comment[146,160|148,158|146,148]/* )[160,161] ;[161,162] export[163,169] comment[170,184|172,182|170,172]/* {[184,185] }[185,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: VariableDeclaration[0,25] kind="var"
    declarations: VariableDeclarator[4,24]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[8,24]
  body[1]: VariableDeclaration[26,52] kind="var"
    declarations: VariableDeclarator[30,51]
      id: Identifier[30,31] name="b"
      init: ObjectExpression[34,51]
  body[2]: VariableDeclaration[53,78] kind="var"
    declarations: VariableDeclarator[57,77]
      id: Identifier[57,58] name="b"
      init: ArrayExpression[61,77]
  body[3]: FunctionDeclaration[79,112]
    id: Identifier[88,89] name="d"
    body: BlockStatement[92,112]
  body[4]: ExpressionStatement[113,139]
    expression: NewExpression[113,138]
      callee: Identifier[117,122] name="Thing"
  body[5]: ExpressionStatement[140,162]
    expression: CallExpression[140,161]
      callee: Identifier[140,145] name="Thing"
  body[6]: ExportNamedDeclaration[163,187]
```

## prints {"mode":"beautify"}: code

```
var a = {};
var b = {};
var b = [];
function d() {}
new Thing();
Thing();
export {};
```

## prints {"mode":"minify"}: code

```
var a={};var b={};var b=[];function d(){}new Thing;Thing();export{};
```

## prints {"mode":"copy"}: code

```
var a = {/* dangling */};
var b = {
  // dangling
};
var b = [/* dangling */];
function d() {
  /* dangling */
}
new Thing(/* dangling */);
Thing(/* dangling */);
export /* dangling */{};

```
