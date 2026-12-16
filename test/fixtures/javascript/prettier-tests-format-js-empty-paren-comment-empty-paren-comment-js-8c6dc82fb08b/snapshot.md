## tokenizes: tokens

```
name[0,3] name[4,6] =[7,8] ([9,10] comment[10,19|12,17|10,12]/* )[19,20] =>[21,23] {[24,25] }[25,26] ([27,28] function[28,36] ([37,38] comment[38,47|40,45|38,40]/* )[47,48] {[49,50] }[50,51] )[51,52] ([52,53] comment[53,62|55,60|53,55]/* )[62,63] function[64,72] name[73,75] ([75,76] comment[76,85|78,83|76,78]/* )[85,86] {[87,88] }[88,89] const[91,96] name[97,100] =[101,102] {[103,104] name[107,108] ([108,109] comment[109,118|111,116|109,111]/* )[118,119] {[120,121] }[121,122] ,[122,123] name[126,127] :[127,128] ([129,130] comment[130,139|132,137|130,132]/* )[139,140] =>[141,143] {[144,145] }[145,146] ,[146,147] name[150,151] :[151,152] function[153,161] ([161,162] comment[162,171|164,169|162,164]/* )[171,172] {[173,174] }[174,175] ,[175,176] name[179,180] :[180,181] function[182,190] name[191,192] ([192,193] comment[193,202|195,200|193,195]/* )[202,203] {[204,205] }[205,206] }[207,208] name[210,211] ([211,212] comment[212,221|214,219|212,214]/* )[221,222] ;[222,223] name[224,225] ([225,226] name[226,227] ,[227,228] comment[229,238|231,236|229,231]/* )[238,239] ;[239,240] name[241,242] ([242,243] name[243,244] ,[244,245] comment[246,255|248,253|246,248]/* name[256,257] )[257,258] ;[258,259] name[260,261] ([261,262] comment[262,271|264,269|262,264]/* name[272,273] ,[273,274] name[275,276] )[276,277] ;[277,278] name[280,283] name[284,286] =[287,288] ([289,290] )[290,291] =>[292,294] import[295,301] ([301,302] name[302,303] comment[304,313|306,311|304,306]/* )[313,314] ;[314,315] name[316,319] name[320,322] =[323,324] ([325,326] )[326,327] =>[328,330] name[331,338] ([338,339] name[339,340] ,[340,341] comment[342,351|344,349|342,344]/* name[352,353] )[353,354] ;[354,355] end=356
```

## parses: tree

```
Program[0,356] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="let"
    declarations: VariableDeclarator[4,26]
      id: Identifier[4,6] name="f1"
      init: ArrowFunctionExpression[9,26]
        body: BlockStatement[24,26]
  body[1]: ExpressionStatement[27,63]
    expression: CallExpression[27,63]
      callee: FunctionExpression[28,51]
        body: BlockStatement[49,51]
  body[2]: FunctionDeclaration[64,89]
    id: Identifier[73,75] name="f2"
    body: BlockStatement[87,89]
  body[3]: VariableDeclaration[91,208] kind="const"
    declarations: VariableDeclarator[97,208]
      id: Identifier[97,100] name="obj"
      init: ObjectExpression[103,208]
        properties[0]: Property[107,122] method kind="init"
          key: Identifier[107,108] name="f"
          value: FunctionExpression[108,122]
            body: BlockStatement[120,122]
        properties[1]: Property[126,146] kind="init"
          key: Identifier[126,127] name="f"
          value: ArrowFunctionExpression[129,146]
            body: BlockStatement[144,146]
        properties[2]: Property[150,175] kind="init"
          key: Identifier[150,151] name="f"
          value: FunctionExpression[153,175]
            body: BlockStatement[173,175]
        properties[3]: Property[179,206] kind="init"
          key: Identifier[179,180] name="f"
          value: FunctionExpression[182,206]
            id: Identifier[191,192] name="f"
            body: BlockStatement[204,206]
  body[4]: ExpressionStatement[210,223]
    expression: CallExpression[210,222]
      callee: Identifier[210,211] name="f"
  body[5]: ExpressionStatement[224,240]
    expression: CallExpression[224,239]
      callee: Identifier[224,225] name="f"
      arguments: Identifier[226,227] name="a"
  body[6]: ExpressionStatement[241,259]
    expression: CallExpression[241,258]
      callee: Identifier[241,242] name="f"
      arguments[0]: Identifier[243,244] name="a"
      arguments[1]: Identifier[256,257] name="b"
  body[7]: ExpressionStatement[260,278]
    expression: CallExpression[260,277]
      callee: Identifier[260,261] name="f"
      arguments[0]: Identifier[272,273] name="a"
      arguments[1]: Identifier[275,276] name="b"
  body[8]: VariableDeclaration[280,315] kind="let"
    declarations: VariableDeclarator[284,314]
      id: Identifier[284,286] name="f3"
      init: ArrowFunctionExpression[289,314] expression
        body: ImportExpression[295,314]
          source: Identifier[302,303] name="a"
  body[9]: VariableDeclaration[316,355] kind="let"
    declarations: VariableDeclarator[320,354]
      id: Identifier[320,322] name="f4"
      init: ArrowFunctionExpression[325,354] expression
        body: CallExpression[331,354]
          callee: Identifier[331,338] name="doThing"
          arguments[0]: Identifier[339,340] name="a"
          arguments[1]: Identifier[352,353] name="b"
```

## prints {"mode":"beautify"}: code

```
let f1 = () => {};
(function () {})();
function f2() {}

const obj = {
  f() {},
  f: () => {},
  f: function () {},
  f: function f() {},
};

f();
f(a);
f(a, b);
f(a, b);

let f3 = () => import(a);
let f4 = () => doThing(a, b);
```

## prints {"mode":"minify"}: code

```
let f1=()=>{};(function(){})();function f2(){}const obj={f(){},f:()=>{},f:function(){},f:function f(){}};f();f(a);f(a,b);f(a,b);let f3=()=>import(a);let f4=()=>doThing(a,b);
```

## prints {"mode":"copy"}: code

```
let f1 = (/* ... */) => {}
(function (/* ... */) {})(/* ... */)
function f2(/* ... */) {}

const obj = {
  f(/* ... */) {},
  f: (/* ... */) => {},
  f: function(/* ... */) {},
  f: function f(/* ... */) {}
}

f(/* ... */);
f(a, /* ... */);
f(a, /* ... */ b);
f(/* ... */ a, b);

let f3 = () => import(a /* ... */);
let f4 = () => doThing(a, /* ... */ b);

```
