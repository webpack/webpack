## tokenizes: tokens

```
name[0,3] name[4,9] ;[9,10] name[11,14] name[15,27] ;[27,28] export[29,35] function[36,44] name[45,58] ([58,59] )[59,60] {[61,62] name[63,75] =[76,77] name[78,83] ;[83,84] }[85,86] name[87,90] name[91,102] =[103,104] void[105,109] num[110,111] ;[111,112] export[113,119] name[120,123] name[124,140] ;[140,141] export[142,148] function[149,157] name[158,173] ([173,174] )[174,175] {[176,177] name[178,194] =[195,196] name[197,208] ;[208,209] }[210,211] name[212,215] name[216,223] ;[223,224] export[225,231] name[232,235] name[236,248] ;[248,249] export[250,256] function[257,265] name[266,272] ([272,273] name[273,277] )[277,278] {[279,280] name[281,288] =[289,290] name[291,295] ;[295,296] }[297,298] export[299,305] function[306,314] name[315,324] ([324,325] )[325,326] {[327,328] name[329,341] =[342,343] name[344,351] ;[351,352] }[353,354] name[355,358] name[359,367] ;[367,368] export[369,375] name[376,379] name[380,383] ,[383,384] name[385,388] ;[388,389] export[390,396] function[397,405] name[406,415] ([415,416] )[416,417] {[418,419] name[420,423] =[424,425] name[426,434] ;[434,435] }[436,437] export[438,444] function[445,453] name[454,464] ([464,465] )[465,466] {[467,468] name[469,472] =[473,474] name[475,483] ;[483,484] }[485,486] name[487,500] ([500,501] )[501,502] ;[502,503] name[504,519] ([519,520] )[520,521] ;[521,522] name[523,529] ([529,530] num[530,531] )[531,532] ;[532,533] name[534,543] ([543,544] )[544,545] ;[545,546] name[547,556] ([556,557] )[557,558] ;[558,559] name[560,570] ([570,571] )[571,572] ;[572,573] name[574,581] .[581,582] name[582,585] ([585,586] name[586,598] ,[598,599] name[600,616] ,[616,617] name[618,630] ,[630,631] name[632,635] ,[635,636] name[637,640] )[640,641] ;[641,642] end=643
```

## parses: tree

```
Program[0,643] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="first"
  body[1]: VariableDeclaration[11,28] kind="let"
    declarations: VariableDeclarator[15,27]
      id: Identifier[15,27] name="privateValue"
  body[2]: ExportNamedDeclaration[29,86]
    declaration: FunctionDeclaration[36,86]
      id: Identifier[45,58] name="privateTarget"
      body: BlockStatement[61,86]
        body: ExpressionStatement[63,84]
          expression: AssignmentExpression[63,83] operator="="
            left: Identifier[63,75] name="privateValue"
            right: Identifier[78,83] name="first"
  body[3]: VariableDeclaration[87,112] kind="let"
    declarations: VariableDeclarator[91,111]
      id: Identifier[91,102] name="initialized"
      init: UnaryExpression[105,111] prefix operator="void"
        argument: Literal[110,111] value=0 raw="0"
  body[4]: ExportNamedDeclaration[113,141]
    declaration: VariableDeclaration[120,141] kind="let"
      declarations: VariableDeclarator[124,140]
        id: Identifier[124,140] name="initializedValue"
  body[5]: ExportNamedDeclaration[142,211]
    declaration: FunctionDeclaration[149,211]
      id: Identifier[158,173] name="withInitializer"
      body: BlockStatement[176,211]
        body: ExpressionStatement[178,209]
          expression: AssignmentExpression[178,208] operator="="
            left: Identifier[178,194] name="initializedValue"
            right: Identifier[197,208] name="initialized"
  body[6]: VariableDeclaration[212,224] kind="let"
    declarations: VariableDeclarator[216,223]
      id: Identifier[216,223] name="changed"
  body[7]: ExportNamedDeclaration[225,249]
    declaration: VariableDeclaration[232,249] kind="let"
      declarations: VariableDeclarator[236,248]
        id: Identifier[236,248] name="changedValue"
  body[8]: ExportNamedDeclaration[250,298]
    declaration: FunctionDeclaration[257,298]
      id: Identifier[266,272] name="assign"
      params: Identifier[273,277] name="next"
      body: BlockStatement[279,298]
        body: ExpressionStatement[281,296]
          expression: AssignmentExpression[281,295] operator="="
            left: Identifier[281,288] name="changed"
            right: Identifier[291,295] name="next"
  body[9]: ExportNamedDeclaration[299,354]
    declaration: FunctionDeclaration[306,354]
      id: Identifier[315,324] name="withWrite"
      body: BlockStatement[327,354]
        body: ExpressionStatement[329,352]
          expression: AssignmentExpression[329,351] operator="="
            left: Identifier[329,341] name="changedValue"
            right: Identifier[344,351] name="changed"
  body[10]: VariableDeclaration[355,368] kind="let"
    declarations: VariableDeclarator[359,367]
      id: Identifier[359,367] name="multiple"
  body[11]: ExportNamedDeclaration[369,389]
    declaration: VariableDeclaration[376,389] kind="let"
      declarations[0]: VariableDeclarator[380,383]
        id: Identifier[380,383] name="one"
      declarations[1]: VariableDeclarator[385,388]
        id: Identifier[385,388] name="two"
  body[12]: ExportNamedDeclaration[390,437]
    declaration: FunctionDeclaration[397,437]
      id: Identifier[406,415] name="firstSite"
      body: BlockStatement[418,437]
        body: ExpressionStatement[420,435]
          expression: AssignmentExpression[420,434] operator="="
            left: Identifier[420,423] name="one"
            right: Identifier[426,434] name="multiple"
  body[13]: ExportNamedDeclaration[438,486]
    declaration: FunctionDeclaration[445,486]
      id: Identifier[454,464] name="secondSite"
      body: BlockStatement[467,486]
        body: ExpressionStatement[469,484]
          expression: AssignmentExpression[469,483] operator="="
            left: Identifier[469,472] name="two"
            right: Identifier[475,483] name="multiple"
  body[14]: ExpressionStatement[487,503]
    expression: CallExpression[487,502]
      callee: Identifier[487,500] name="privateTarget"
  body[15]: ExpressionStatement[504,522]
    expression: CallExpression[504,521]
      callee: Identifier[504,519] name="withInitializer"
  body[16]: ExpressionStatement[523,533]
    expression: CallExpression[523,532]
      callee: Identifier[523,529] name="assign"
      arguments: Literal[530,531] value=3 raw="3"
  body[17]: ExpressionStatement[534,546]
    expression: CallExpression[534,545]
      callee: Identifier[534,543] name="withWrite"
  body[18]: ExpressionStatement[547,559]
    expression: CallExpression[547,558]
      callee: Identifier[547,556] name="firstSite"
  body[19]: ExpressionStatement[560,573]
    expression: CallExpression[560,572]
      callee: Identifier[560,570] name="secondSite"
  body[20]: ExpressionStatement[574,642]
    expression: CallExpression[574,641]
      callee: MemberExpression[574,585]
        object: Identifier[574,581] name="console"
        property: Identifier[582,585] name="log"
      arguments[0]: Identifier[586,598] name="privateValue"
      arguments[1]: Identifier[600,616] name="initializedValue"
      arguments[2]: Identifier[618,630] name="changedValue"
      arguments[3]: Identifier[632,635] name="one"
      arguments[4]: Identifier[637,640] name="two"
```

## prints {"mode":"beautify"}: code

```
let first;
let privateValue;
export function privateTarget() {
  privateValue = first;
}
let initialized = void 0;
export let initializedValue;
export function withInitializer() {
  initializedValue = initialized;
}
let changed;
export let changedValue;
export function assign(next) {
  changed = next;
}
export function withWrite() {
  changedValue = changed;
}
let multiple;
export let one, two;
export function firstSite() {
  one = multiple;
}
export function secondSite() {
  two = multiple;
}
privateTarget();
withInitializer();
assign(3);
withWrite();
firstSite();
secondSite();
console.log(privateValue, initializedValue, changedValue, one, two);
```

## prints {"mode":"minify"}: code

```
let first;let privateValue;export function privateTarget(){privateValue=first}let initialized=void 0;export let initializedValue;export function withInitializer(){initializedValue=initialized}let changed;export let changedValue;export function assign(next){changed=next}export function withWrite(){changedValue=changed}let multiple;export let one,two;export function firstSite(){one=multiple}export function secondSite(){two=multiple}privateTarget();withInitializer();assign(3);withWrite();firstSite();secondSite();console.log(privateValue,initializedValue,changedValue,one,two);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
let e,t;export function privateTarget(){t=e}export let initializedValue;export function withInitializer(){initializedValue=void 0}let i;export let changedValue;export function assign(e){i=e}export function withWrite(){changedValue=i}let n;export let one,two;export function firstSite(){one=n}export function secondSite(){two=n}privateTarget(),withInitializer(),assign(3),withWrite(),firstSite(),secondSite(),console.log(t,initializedValue,changedValue,one,two);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":true,"ecma":2020,"mode":"minify"}: code

```
let first,privateValue;export function privateTarget(){privateValue=first}export let initializedValue;export function withInitializer(){initializedValue=void 0}let changed;export let changedValue;export function assign(next){changed=next}export function withWrite(){changedValue=changed}let multiple;export let one,two;export function firstSite(){one=multiple}export function secondSite(){two=multiple}privateTarget(),withInitializer(),assign(3),withWrite(),firstSite(),secondSite(),console.log(privateValue,initializedValue,changedValue,one,two);
```

## prints {"mode":"copy"}: code

```
let first;
let privateValue;
export function privateTarget() { privateValue = first; }
let initialized = void 0;
export let initializedValue;
export function withInitializer() { initializedValue = initialized; }
let changed;
export let changedValue;
export function assign(next) { changed = next; }
export function withWrite() { changedValue = changed; }
let multiple;
export let one, two;
export function firstSite() { one = multiple; }
export function secondSite() { two = multiple; }
privateTarget(); withInitializer(); assign(3); withWrite(); firstSite(); secondSite();
console.log(privateValue, initializedValue, changedValue, one, two);

```
