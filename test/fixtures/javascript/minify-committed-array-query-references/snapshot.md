## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] [[15,16] function[16,24] ([25,26] )[26,27] {[28,29] return[30,36] this[37,41] .[41,42] name[42,48] ;[48,49] }[50,51] ][51,52] ;[52,53] name[54,61] .[61,62] name[62,65] ([65,66] [[66,67] ...[67,70] name[70,78] ,[78,79] num[80,81] ][81,82] [[82,83] num[83,84] ][84,85] ([85,86] )[86,87] )[87,88] ;[88,89] function[90,98] name[99,102] ([102,103] )[103,104] {[105,106] return[107,113] name[114,119] .[119,120] name[120,127] ([127,128] this[128,132] )[132,133] ;[133,134] }[135,136] var[137,140] name[141,147] =[148,149] [[150,151] name[151,154] ][154,155] ;[155,156] name[157,164] .[164,165] name[165,168] ([168,169] ([169,170] [[170,171] ...[171,174] name[174,180] ,[180,181] num[182,183] ][183,184] [[184,185] num[185,186] ][186,187] )[187,188] `[188,189] template[189,194] `[194,195] )[195,196] ;[196,197] var[198,201] name[202,208] =[209,210] [[211,212] num[212,213] ,[213,214] num[215,216] ][216,217] ;[217,218] name[219,226] .[226,227] name[227,230] ([230,231] ++/--[231,233] [[233,234] ...[234,237] name[237,243] ,[243,244] num[245,246] ][246,247] [[247,248] num[248,249] ][249,250] )[250,251] ;[251,252] var[253,256] name[257,264] =[265,266] [[267,268] num[268,269] ,[269,270] num[271,272] ][272,273] ;[273,274] name[275,282] .[282,283] name[283,286] ([286,287] delete[287,293] [[294,295] ...[295,298] name[298,305] ,[305,306] num[307,308] ][308,309] [[309,310] num[310,311] ][311,312] )[312,313] ;[313,314] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body[0]: VariableDeclaration[0,53] kind="var"
    declarations: VariableDeclarator[4,52]
      id: Identifier[4,12] name="callable"
      init: ArrayExpression[15,52]
        elements: FunctionExpression[16,51]
          body: BlockStatement[28,51]
            body: ReturnStatement[30,49]
              argument: MemberExpression[37,48]
                object: ThisExpression[37,41]
                property: Identifier[42,48] name="length"
  body[1]: ExpressionStatement[54,89]
    expression: CallExpression[54,88]
      callee: MemberExpression[54,65]
        object: Identifier[54,61] name="console"
        property: Identifier[62,65] name="log"
      arguments: CallExpression[66,87]
        callee: MemberExpression[66,85] computed
          object: ArrayExpression[66,82]
            elements[0]: SpreadElement[67,78]
              argument: Identifier[70,78] name="callable"
            elements[1]: Literal[80,81] value=2 raw="2"
          property: Literal[83,84] value=0 raw="0"
  body[2]: FunctionDeclaration[90,136]
    id: Identifier[99,102] name="tag"
    body: BlockStatement[105,136]
      body: ReturnStatement[107,134]
        argument: CallExpression[114,133]
          callee: MemberExpression[114,127]
            object: Identifier[114,119] name="Array"
            property: Identifier[120,127] name="isArray"
          arguments: ThisExpression[128,132]
  body[3]: VariableDeclaration[137,156] kind="var"
    declarations: VariableDeclarator[141,155]
      id: Identifier[141,147] name="tagged"
      init: ArrayExpression[150,155]
        elements: Identifier[151,154] name="tag"
  body[4]: ExpressionStatement[157,197]
    expression: CallExpression[157,196]
      callee: MemberExpression[157,168]
        object: Identifier[157,164] name="console"
        property: Identifier[165,168] name="log"
      arguments: TaggedTemplateExpression[169,195]
        tag: MemberExpression[170,187] computed
          object: ArrayExpression[170,184]
            elements[0]: SpreadElement[171,180]
              argument: Identifier[174,180] name="tagged"
            elements[1]: Literal[182,183] value=2 raw="2"
          property: Literal[185,186] value=0 raw="0"
        quasi: TemplateLiteral[188,195]
          quasis: TemplateElement[189,194] value={"raw":"value","cooked":"value"} tail
  body[5]: VariableDeclaration[198,218] kind="var"
    declarations: VariableDeclarator[202,217]
      id: Identifier[202,208] name="values"
      init: ArrayExpression[211,217]
        elements[0]: Literal[212,213] value=4 raw="4"
        elements[1]: Literal[215,216] value=5 raw="5"
  body[6]: ExpressionStatement[219,252]
    expression: CallExpression[219,251]
      callee: MemberExpression[219,230]
        object: Identifier[219,226] name="console"
        property: Identifier[227,230] name="log"
      arguments: UpdateExpression[231,250] prefix operator="++"
        argument: MemberExpression[233,250] computed
          object: ArrayExpression[233,247]
            elements[0]: SpreadElement[234,243]
              argument: Identifier[237,243] name="values"
            elements[1]: Literal[245,246] value=2 raw="2"
          property: Literal[248,249] value=1 raw="1"
  body[7]: VariableDeclaration[253,274] kind="var"
    declarations: VariableDeclarator[257,273]
      id: Identifier[257,264] name="deleted"
      init: ArrayExpression[267,273]
        elements[0]: Literal[268,269] value=4 raw="4"
        elements[1]: Literal[271,272] value=5 raw="5"
  body[8]: ExpressionStatement[275,314]
    expression: CallExpression[275,313]
      callee: MemberExpression[275,286]
        object: Identifier[275,282] name="console"
        property: Identifier[283,286] name="log"
      arguments: UnaryExpression[287,312] prefix operator="delete"
        argument: MemberExpression[294,312] computed
          object: ArrayExpression[294,309]
            elements[0]: SpreadElement[295,305]
              argument: Identifier[298,305] name="deleted"
            elements[1]: Literal[307,308] value=2 raw="2"
          property: Literal[310,311] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var callable = [
  function () {
    return this.length;
  }
];
console.log([...callable, 2][0]());
function tag() {
  return Array.isArray(this);
}
var tagged = [tag];
console.log([...tagged, 2][0]`value`);
var values = [4, 5];
console.log(++[...values, 2][1]);
var deleted = [4, 5];
console.log(delete [...deleted, 2][1]);
```

## prints {"mode":"minify"}: code

```
var callable=[function(){return this.length}];console.log([...callable,2][0]());function tag(){return Array.isArray(this)}var tagged=[tag];console.log([...tagged,2][0]`value`);var values=[4,5];console.log(++[...values,2][1]);var deleted=[4,5];console.log(delete[...deleted,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```

## prints {"mode":"copy"}: code

```
var callable = [function () { return this.length; }];
console.log([...callable, 2][0]());
function tag() { return Array.isArray(this); }
var tagged = [tag];
console.log(([...tagged, 2][0])`value`);
var values = [4, 5];
console.log(++[...values, 2][1]);
var deleted = [4, 5];
console.log(delete [...deleted, 2][1]);

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"script"}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":true,"sourceType":"script"}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"module"}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"module"}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"module"}: code

```
console.log([function(){return this.length},2][0]()),console.log([function(){return Array.isArray(this)},2][0]`value`),console.log(++[4,5,2][1]),console.log(delete[4,5,2][1]);
```
