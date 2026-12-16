## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] ,[20,21] name[22,28] )[28,29] {[30,31] this[32,36] .[36,37] name[37,42] =[43,44] name[45,50] +/-[51,52] name[53,59] ;[59,60] }[61,62] name[63,68] .[68,69] name[69,78] .[78,79] name[79,83] =[84,85] string[86,93|87,92]="value" ;[93,94] var[95,98] name[99,106] =[107,108] {[109,110] name[111,116] :[116,117] num[118,121] }[122,123] ;[123,124] var[125,128] name[129,134] =[135,136] name[137,142] .[142,143] name[143,147] ([147,148] name[148,155] ,[155,156] num[157,158] )[158,159] ;[159,160] var[161,164] name[165,171] =[172,173] new[174,177] name[178,183] ([183,184] num[184,185] )[185,186] ;[186,187] name[188,195] .[195,196] name[196,199] ([199,200] name[200,206] .[206,207] name[207,212] ,[212,213] name[214,220] .[220,221] name[221,225] ,[225,226] name[227,233] instanceof[234,244] name[245,250] ,[250,251] name[252,258] instanceof[259,269] name[270,275] ,[275,276] name[277,284] .[284,285] name[285,290] )[290,291] ;[291,292] function[293,301] name[302,314] ([314,315] name[315,320] )[320,321] {[322,323] this[324,328] .[328,329] name[329,334] =[335,336] num[337,338] ;[338,339] return[340,346] {[347,348] name[349,354] :[354,355] name[356,361] }[362,363] ;[363,364] }[365,366] function[367,375] name[376,391] ([391,392] name[392,397] )[397,398] {[399,400] this[401,405] .[405,406] name[406,411] =[412,413] name[414,419] ;[419,420] return[421,427] num[428,429] ;[429,430] }[431,432] var[433,436] name[437,448] =[449,450] name[451,463] .[463,464] name[464,468] ([468,469] name[469,476] ,[476,477] num[478,479] )[479,480] ;[480,481] var[482,485] name[486,500] =[501,502] name[503,518] .[518,519] name[519,523] ([523,524] name[524,531] ,[531,532] num[533,534] )[534,535] ;[535,536] name[537,544] .[544,545] name[545,548] ([548,549] new[549,552] name[553,564] ([564,565] )[565,566] .[566,567] name[567,572] ,[572,573] new[574,577] name[578,592] ([592,593] )[593,594] .[594,595] name[595,600] ,[600,601] name[602,609] .[609,610] name[610,615] )[615,616] ;[616,617] var[618,621] name[622,627] =[628,629] name[630,635] .[635,636] name[636,640] ([640,641] null[641,645] ,[645,646] num[647,648] )[648,649] ;[649,650] name[651,658] .[658,659] name[659,662] ([662,663] new[663,666] name[667,672] ([672,673] )[673,674] .[674,675] name[675,680] )[680,681] ;[681,682] end=683
```

## parses: tree

```
Program[0,683] sourceType="module"
  body[0]: FunctionDeclaration[0,62]
    id: Identifier[9,14] name="Value"
    params[0]: Identifier[15,20] name="first"
    params[1]: Identifier[22,28] name="second"
    body: BlockStatement[30,62]
      body: ExpressionStatement[32,60]
        expression: AssignmentExpression[32,59] operator="="
          left: MemberExpression[32,42]
            object: ThisExpression[32,36]
            property: Identifier[37,42] name="total"
          right: BinaryExpression[45,59] operator="+"
            left: Identifier[45,50] name="first"
            right: Identifier[53,59] name="second"
  body[1]: ExpressionStatement[63,94]
    expression: AssignmentExpression[63,93] operator="="
      left: MemberExpression[63,83]
        object: MemberExpression[63,78]
          object: Identifier[63,68] name="Value"
          property: Identifier[69,78] name="prototype"
        property: Identifier[79,83] name="kind"
      right: Literal[86,93] value="value" raw="\"value\""
  body[2]: VariableDeclaration[95,124] kind="var"
    declarations: VariableDeclarator[99,123]
      id: Identifier[99,106] name="ignored"
      init: ObjectExpression[109,123]
        properties: Property[111,121] kind="init"
          key: Identifier[111,116] name="total"
          value: Literal[118,121] value=100 raw="100"
  body[3]: VariableDeclaration[125,160] kind="var"
    declarations: VariableDeclarator[129,159]
      id: Identifier[129,134] name="Bound"
      init: CallExpression[137,159]
        callee: MemberExpression[137,147]
          object: Identifier[137,142] name="Value"
          property: Identifier[143,147] name="bind"
        arguments[0]: Identifier[148,155] name="ignored"
        arguments[1]: Literal[157,158] value=2 raw="2"
  body[4]: VariableDeclaration[161,187] kind="var"
    declarations: VariableDeclarator[165,186]
      id: Identifier[165,171] name="result"
      init: NewExpression[174,186]
        callee: Identifier[178,183] name="Bound"
        arguments: Literal[184,185] value=3 raw="3"
  body[5]: ExpressionStatement[188,292]
    expression: CallExpression[188,291]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments[0]: MemberExpression[200,212]
        object: Identifier[200,206] name="result"
        property: Identifier[207,212] name="total"
      arguments[1]: MemberExpression[214,225]
        object: Identifier[214,220] name="result"
        property: Identifier[221,225] name="kind"
      arguments[2]: BinaryExpression[227,250] operator="instanceof"
        left: Identifier[227,233] name="result"
        right: Identifier[245,250] name="Value"
      arguments[3]: BinaryExpression[252,275] operator="instanceof"
        left: Identifier[252,258] name="result"
        right: Identifier[270,275] name="Bound"
      arguments[4]: MemberExpression[277,290]
        object: Identifier[277,284] name="ignored"
        property: Identifier[285,290] name="total"
  body[6]: FunctionDeclaration[293,366]
    id: Identifier[302,314] name="ReturnObject"
    params: Identifier[315,320] name="value"
    body: BlockStatement[322,366]
      body[0]: ExpressionStatement[324,339]
        expression: AssignmentExpression[324,338] operator="="
          left: MemberExpression[324,334]
            object: ThisExpression[324,328]
            property: Identifier[329,334] name="value"
          right: Literal[337,338] value=1 raw="1"
      body[1]: ReturnStatement[340,364]
        argument: ObjectExpression[347,363]
          properties: Property[349,361] kind="init"
            key: Identifier[349,354] name="value"
            value: Identifier[356,361] name="value"
  body[7]: FunctionDeclaration[367,432]
    id: Identifier[376,391] name="ReturnPrimitive"
    params: Identifier[392,397] name="value"
    body: BlockStatement[399,432]
      body[0]: ExpressionStatement[401,420]
        expression: AssignmentExpression[401,419] operator="="
          left: MemberExpression[401,411]
            object: ThisExpression[401,405]
            property: Identifier[406,411] name="value"
          right: Identifier[414,419] name="value"
      body[1]: ReturnStatement[421,430]
        argument: Literal[428,429] value=1 raw="1"
  body[8]: VariableDeclaration[433,481] kind="var"
    declarations: VariableDeclarator[437,480]
      id: Identifier[437,448] name="ObjectBound"
      init: CallExpression[451,480]
        callee: MemberExpression[451,468]
          object: Identifier[451,463] name="ReturnObject"
          property: Identifier[464,468] name="bind"
        arguments[0]: Identifier[469,476] name="ignored"
        arguments[1]: Literal[478,479] value=6 raw="6"
  body[9]: VariableDeclaration[482,536] kind="var"
    declarations: VariableDeclarator[486,535]
      id: Identifier[486,500] name="PrimitiveBound"
      init: CallExpression[503,535]
        callee: MemberExpression[503,523]
          object: Identifier[503,518] name="ReturnPrimitive"
          property: Identifier[519,523] name="bind"
        arguments[0]: Identifier[524,531] name="ignored"
        arguments[1]: Literal[533,534] value=7 raw="7"
  body[10]: ExpressionStatement[537,617]
    expression: CallExpression[537,616]
      callee: MemberExpression[537,548]
        object: Identifier[537,544] name="console"
        property: Identifier[545,548] name="log"
      arguments[0]: MemberExpression[549,572]
        object: NewExpression[549,566]
          callee: Identifier[553,564] name="ObjectBound"
        property: Identifier[567,572] name="value"
      arguments[1]: MemberExpression[574,600]
        object: NewExpression[574,594]
          callee: Identifier[578,592] name="PrimitiveBound"
        property: Identifier[595,600] name="value"
      arguments[2]: MemberExpression[602,615]
        object: Identifier[602,609] name="ignored"
        property: Identifier[610,615] name="total"
  body[11]: VariableDeclaration[618,650] kind="var"
    declarations: VariableDeclarator[622,649]
      id: Identifier[622,627] name="Twice"
      init: CallExpression[630,649]
        callee: MemberExpression[630,640]
          object: Identifier[630,635] name="Bound"
          property: Identifier[636,640] name="bind"
        arguments[0]: Literal[641,645] raw="null"
        arguments[1]: Literal[647,648] value=4 raw="4"
  body[12]: ExpressionStatement[651,682]
    expression: CallExpression[651,681]
      callee: MemberExpression[651,662]
        object: Identifier[651,658] name="console"
        property: Identifier[659,662] name="log"
      arguments: MemberExpression[663,680]
        object: NewExpression[663,674]
          callee: Identifier[667,672] name="Twice"
        property: Identifier[675,680] name="total"
```

## prints {"mode":"beautify"}: code

```
function Value(first, second) {
  this.total = first + second;
}
Value.prototype.kind = "value";
var ignored = { total: 100 };
var Bound = Value.bind(ignored, 2);
var result = new Bound(3);
console.log(
  result.total,
  result.kind,
  result instanceof Value,
  result instanceof Bound,
  ignored.total
);
function ReturnObject(value) {
  this.value = 1;
  return { value: value };
}
function ReturnPrimitive(value) {
  this.value = value;
  return 1;
}
var ObjectBound = ReturnObject.bind(ignored, 6);
var PrimitiveBound = ReturnPrimitive.bind(ignored, 7);
console.log(
  (new ObjectBound()).value,
  (new PrimitiveBound()).value,
  ignored.total
);
var Twice = Bound.bind(null, 4);
console.log((new Twice()).total);
```

## prints {"mode":"minify"}: code

```
function Value(first,second){this.total=first+second}Value.prototype.kind="value";var ignored={total:100};var Bound=Value.bind(ignored,2);var result=new Bound(3);console.log(result.total,result.kind,result instanceof Value,result instanceof Bound,ignored.total);function ReturnObject(value){this.value=1;return{value:value}}function ReturnPrimitive(value){this.value=value;return 1}var ObjectBound=ReturnObject.bind(ignored,6);var PrimitiveBound=ReturnPrimitive.bind(ignored,7);console.log((new ObjectBound).value,(new PrimitiveBound).value,ignored.total);var Twice=Bound.bind(null,4);console.log((new Twice).total);
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
function Value(first,second){this.total=first+second}Value.prototype.kind="value";var ignored={total:100};var Bound=Value.bind(ignored,2);var result=new Bound(3);console.log(result.total,result.kind,result instanceof Value,result instanceof Bound,ignored.total);function ReturnObject(value){this.value=1;return{value:value}}function ReturnPrimitive(value){this.value=value;return 1}var ObjectBound=ReturnObject.bind(ignored,6);var PrimitiveBound=ReturnPrimitive.bind(ignored,7);console.log((new ObjectBound).value,(new PrimitiveBound).value,ignored.total);var Twice=Bound.bind(null,4);console.log((new Twice).total);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
function Value(first,second){this.total=first+second}Value.prototype.kind="value";var ignored={total:100},Bound=Value.bind(ignored,2),result=new Bound(3);console.log(result.total,result.kind,result instanceof Value,result instanceof Bound,ignored.total);function ReturnObject(value){this.value=1;return{value:value}}function ReturnPrimitive(value){return this.value=value,1}var ObjectBound=ReturnObject.bind(ignored,6),PrimitiveBound=ReturnPrimitive.bind(ignored,7);console.log((new ObjectBound).value,(new PrimitiveBound).value,ignored.total);var Twice=Bound.bind(null,4);console.log((new Twice).total);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
function e(e,n){this.total=e+n}e.prototype.kind="value";var n={total:100},t=e.bind(n,2),o=new t(3);console.log(o.total,o.kind,o instanceof e,o instanceof t,n.total);var u=function(value){this.value=1;return{value:value}}.bind(n,6),i=function(value){return this.value=value,1}.bind(n,7);console.log((new u).value,(new i).value,n.total),console.log((new(t.bind(null,4))).total);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
function Value(first,second){this.total=first+second}Value.prototype.kind="value";var ignored={total:100},Bound=Value.bind(ignored,2),result=new Bound(3);console.log(result.total,result.kind,result instanceof Value,result instanceof Bound,ignored.total);function ReturnObject(value){this.value=1;return{value:value}}function ReturnPrimitive(value){return this.value=value,1}var ObjectBound=ReturnObject.bind(ignored,6),PrimitiveBound=ReturnPrimitive.bind(ignored,7);console.log((new ObjectBound).value,(new PrimitiveBound).value,ignored.total);var Twice=Bound.bind(null,4);console.log((new Twice).total);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
function Value(e,n){this.total=e+n}Value.prototype.kind="value"
var ignored={total:100},Bound=Value.bind(ignored,2),result=new Bound(3)
console.log(result.total,result.kind,result instanceof Value,result instanceof Bound,ignored.total)
function ReturnObject(value){this.value=1
return{value}}function ReturnPrimitive(value){this.value=value
return 1}var ObjectBound=ReturnObject.bind(ignored,6),PrimitiveBound=ReturnPrimitive.bind(ignored,7)
console.log((new ObjectBound).value,(new PrimitiveBound).value,ignored.total)
var Twice=Bound.bind(null,4)
console.log((new Twice).total)

```

## prints {"mode":"copy"}: code

```
function Value(first, second) { this.total = first + second; }
Value.prototype.kind = "value";
var ignored = { total: 100 };
var Bound = Value.bind(ignored, 2);
var result = new Bound(3);
console.log(result.total, result.kind, result instanceof Value, result instanceof Bound, ignored.total);
function ReturnObject(value) { this.value = 1; return { value: value }; }
function ReturnPrimitive(value) { this.value = value; return 1; }
var ObjectBound = ReturnObject.bind(ignored, 6);
var PrimitiveBound = ReturnPrimitive.bind(ignored, 7);
console.log(new ObjectBound().value, new PrimitiveBound().value, ignored.total);
var Twice = Bound.bind(null, 4);
console.log(new Twice().total);

```
