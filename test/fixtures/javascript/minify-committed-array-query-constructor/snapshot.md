## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] name[10,16] .[16,17] name[17,41] ([41,42] name[42,47] .[47,48] name[48,57] ,[57,58] string[58,71|59,70]="constructor" )[71,72] ;[72,73] name[73,79] .[79,80] name[80,94] ([94,95] name[95,100] .[100,101] name[101,110] ,[110,111] string[111,124|112,123]="constructor" ,[124,125] {[125,126] name[126,129] :[129,130] function[130,138] ([138,139] )[139,140] {[140,141] name[141,148] .[148,149] name[149,152] ([152,153] string[153,166|154,165]="constructor" )[166,167] ;[167,168] return[168,174] name[175,180] }[180,181] ,[181,182] name[182,194] :[194,195] true[195,199] }[199,200] )[200,201] ;[201,202] var[202,205] name[206,210] =[210,211] [[211,212] num[212,213] ,[213,214] num[214,215] ][215,216] ;[216,217] name[217,224] .[224,225] name[225,228] ([228,229] [[229,230] ...[230,233] name[233,237] ,[237,238] num[238,239] ][239,240] .[240,241] name[241,246] ([246,247] num[247,248] )[248,249] [[249,250] num[250,251] ][251,252] )[252,253] ;[253,254] name[254,260] .[260,261] name[261,275] ([275,276] name[276,281] .[281,282] name[282,291] ,[291,292] string[292,305|293,304]="constructor" ,[305,306] name[306,311] )[311,312] ;[312,313] end=314
```

## parses: tree

```
Program[0,314] sourceType="module"
  body[0]: VariableDeclaration[0,73] kind="var"
    declarations: VariableDeclarator[4,72]
      id: Identifier[4,9] name="saved"
      init: CallExpression[10,72]
        callee: MemberExpression[10,41]
          object: Identifier[10,16] name="Object"
          property: Identifier[17,41] name="getOwnPropertyDescriptor"
        arguments[0]: MemberExpression[42,57]
          object: Identifier[42,47] name="Array"
          property: Identifier[48,57] name="prototype"
        arguments[1]: Literal[58,71] value="constructor" raw="\"constructor\""
  body[1]: ExpressionStatement[73,202]
    expression: CallExpression[73,201]
      callee: MemberExpression[73,94]
        object: Identifier[73,79] name="Object"
        property: Identifier[80,94] name="defineProperty"
      arguments[0]: MemberExpression[95,110]
        object: Identifier[95,100] name="Array"
        property: Identifier[101,110] name="prototype"
      arguments[1]: Literal[111,124] value="constructor" raw="\"constructor\""
      arguments[2]: ObjectExpression[125,200]
        properties[0]: Property[126,181] kind="init"
          key: Identifier[126,129] name="get"
          value: FunctionExpression[130,181]
            body: BlockStatement[140,181]
              body[0]: ExpressionStatement[141,168]
                expression: CallExpression[141,167]
                  callee: MemberExpression[141,152]
                    object: Identifier[141,148] name="console"
                    property: Identifier[149,152] name="log"
                  arguments: Literal[153,166] value="constructor" raw="\"constructor\""
              body[1]: ReturnStatement[168,180]
                argument: Identifier[175,180] name="Array"
        properties[1]: Property[182,199] kind="init"
          key: Identifier[182,194] name="configurable"
          value: Literal[195,199] value=true raw="true"
  body[2]: VariableDeclaration[202,217] kind="var"
    declarations: VariableDeclarator[206,216]
      id: Identifier[206,210] name="list"
      init: ArrayExpression[211,216]
        elements[0]: Literal[212,213] value=4 raw="4"
        elements[1]: Literal[214,215] value=5 raw="5"
  body[3]: ExpressionStatement[217,254]
    expression: CallExpression[217,253]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: MemberExpression[229,252] computed
        object: CallExpression[229,249]
          callee: MemberExpression[229,246]
            object: ArrayExpression[229,240]
              elements[0]: SpreadElement[230,237]
                argument: Identifier[233,237] name="list"
              elements[1]: Literal[238,239] value=2 raw="2"
            property: Identifier[241,246] name="slice"
          arguments: Literal[247,248] value=1 raw="1"
        property: Literal[250,251] value=0 raw="0"
  body[4]: ExpressionStatement[254,313]
    expression: CallExpression[254,312]
      callee: MemberExpression[254,275]
        object: Identifier[254,260] name="Object"
        property: Identifier[261,275] name="defineProperty"
      arguments[0]: MemberExpression[276,291]
        object: Identifier[276,281] name="Array"
        property: Identifier[282,291] name="prototype"
      arguments[1]: Literal[292,305] value="constructor" raw="\"constructor\""
      arguments[2]: Identifier[306,311] name="saved"
```

## prints {"mode":"beautify"}: code

```
var saved = Object.getOwnPropertyDescriptor(Array.prototype, "constructor");
Object.defineProperty(
  Array.prototype,
  "constructor",
  {
    get: function () {
      console.log("constructor");
      return Array;
    },
    configurable: true,
  }
);
var list = [4, 5];
console.log([...list, 2].slice(1)[0]);
Object.defineProperty(Array.prototype, "constructor", saved);
```

## prints {"mode":"minify"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){console.log("constructor");return Array},configurable:true});var list=[4,5];console.log([...list,2].slice(1)[0]);Object.defineProperty(Array.prototype,"constructor",saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
var r=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",r);
```

## prints {"mode":"copy"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){console.log("constructor");return Array},configurable:true});var list=[4,5];console.log([...list,2].slice(1)[0]);Object.defineProperty(Array.prototype,"constructor",saved);

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"script"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":true,"sourceType":"script"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"module"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"module"}: code

```
var r=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",r);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"module"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array.prototype,"constructor");Object.defineProperty(Array.prototype,"constructor",{get:function(){return console.log("constructor"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array.prototype,"constructor",saved);
```
