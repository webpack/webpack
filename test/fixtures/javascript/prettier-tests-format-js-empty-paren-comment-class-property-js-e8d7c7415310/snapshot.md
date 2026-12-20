## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,15] ([15,16] comment[16,25|18,23|16,18]/* )[25,26] {[27,28] }[28,29] name[32,33] ([33,34] )[34,35] comment[36,45|38,43|36,38]/* {[46,47] }[47,48] name[51,52] =[53,54] ([55,56] comment[56,65|58,63|56,58]/* )[65,66] =>[67,69] {[70,71] }[71,72] ;[72,73] name[76,82] name[83,84] ([84,85] comment[85,94|87,92|85,87]/* )[94,95] {[96,97] }[97,98] ;[98,99] name[102,108] name[109,110] =[111,112] ([113,114] comment[114,123|116,121|114,116]/* )[123,124] =>[125,127] {[128,129] }[129,130] ;[130,131] name[134,140] name[141,142] =[143,144] function[145,153] ([153,154] comment[154,163|156,161|154,156]/* )[163,164] {[165,166] }[166,167] ;[167,168] name[171,177] name[178,179] =[180,181] function[182,190] name[191,192] ([192,193] comment[193,202|195,200|193,195]/* )[202,203] {[204,205] }[205,206] ;[206,207] }[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body: ClassDeclaration[0,209]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,209]
      body[0]: MethodDefinition[14,29] kind="method"
        key: Identifier[14,15] name="f"
        value: FunctionExpression[15,29]
          body: BlockStatement[27,29]
      body[1]: MethodDefinition[32,48] kind="method"
        key: Identifier[32,33] name="f"
        value: FunctionExpression[33,48]
          body: BlockStatement[46,48]
      body[2]: PropertyDefinition[51,73]
        key: Identifier[51,52] name="f"
        value: ArrowFunctionExpression[55,72]
          body: BlockStatement[70,72]
      body[3]: MethodDefinition[76,98] static kind="method"
        key: Identifier[83,84] name="f"
        value: FunctionExpression[84,98]
          body: BlockStatement[96,98]
      body[4]: PropertyDefinition[102,131] static
        key: Identifier[109,110] name="f"
        value: ArrowFunctionExpression[113,130]
          body: BlockStatement[128,130]
      body[5]: PropertyDefinition[134,168] static
        key: Identifier[141,142] name="f"
        value: FunctionExpression[145,167]
          body: BlockStatement[165,167]
      body[6]: PropertyDefinition[171,207] static
        key: Identifier[178,179] name="f"
        value: FunctionExpression[182,206]
          id: Identifier[191,192] name="f"
          body: BlockStatement[204,206]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  f() {}
  f() {}
  f=() => {};
  static f() {}
  static f=() => {};
  static f=function () {};
  static f=function f() {};
}
```

## prints {"mode":"minify"}: code

```
class Foo{f(){}f(){}f=()=>{};static f(){}static f=()=>{};static f=function(){};static f=function f(){}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  f(/* ... */) {}
  f() /* ... */ {}
  f = (/* ... */) => {};
  static f(/* ... */) {};
  static f = (/* ... */) => {};
  static f = function(/* ... */) {};
  static f = function f(/* ... */) {};
}

```
