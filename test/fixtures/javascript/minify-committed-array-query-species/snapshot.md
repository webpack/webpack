## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] name[10,16] .[16,17] name[17,41] ([41,42] name[42,47] ,[47,48] name[48,54] .[54,55] name[55,62] )[62,63] ;[63,64] name[64,70] .[70,71] name[71,85] ([85,86] name[86,91] ,[91,92] name[92,98] .[98,99] name[99,106] ,[106,107] {[107,108] name[108,111] :[111,112] function[112,120] ([120,121] )[121,122] {[122,123] name[123,130] .[130,131] name[131,134] ([134,135] string[135,144|136,143]="species" )[144,145] ;[145,146] return[146,152] name[153,158] }[158,159] ,[159,160] name[160,172] :[172,173] true[173,177] }[177,178] )[178,179] ;[179,180] var[180,183] name[184,188] =[188,189] [[189,190] num[190,191] ,[191,192] num[192,193] ][193,194] ;[194,195] name[195,202] .[202,203] name[203,206] ([206,207] [[207,208] ...[208,211] name[211,215] ,[215,216] num[216,217] ][217,218] .[218,219] name[219,224] ([224,225] num[225,226] )[226,227] [[227,228] num[228,229] ][229,230] )[230,231] ;[231,232] name[232,238] .[238,239] name[239,253] ([253,254] name[254,259] ,[259,260] name[260,266] .[266,267] name[267,274] ,[274,275] name[275,280] )[280,281] ;[281,282] end=283
```

## parses: tree

```
Program[0,283] sourceType="module"
  body[0]: VariableDeclaration[0,64] kind="var"
    declarations: VariableDeclarator[4,63]
      id: Identifier[4,9] name="saved"
      init: CallExpression[10,63]
        callee: MemberExpression[10,41]
          object: Identifier[10,16] name="Object"
          property: Identifier[17,41] name="getOwnPropertyDescriptor"
        arguments[0]: Identifier[42,47] name="Array"
        arguments[1]: MemberExpression[48,62]
          object: Identifier[48,54] name="Symbol"
          property: Identifier[55,62] name="species"
  body[1]: ExpressionStatement[64,180]
    expression: CallExpression[64,179]
      callee: MemberExpression[64,85]
        object: Identifier[64,70] name="Object"
        property: Identifier[71,85] name="defineProperty"
      arguments[0]: Identifier[86,91] name="Array"
      arguments[1]: MemberExpression[92,106]
        object: Identifier[92,98] name="Symbol"
        property: Identifier[99,106] name="species"
      arguments[2]: ObjectExpression[107,178]
        properties[0]: Property[108,159] kind="init"
          key: Identifier[108,111] name="get"
          value: FunctionExpression[112,159]
            body: BlockStatement[122,159]
              body[0]: ExpressionStatement[123,146]
                expression: CallExpression[123,145]
                  callee: MemberExpression[123,134]
                    object: Identifier[123,130] name="console"
                    property: Identifier[131,134] name="log"
                  arguments: Literal[135,144] value="species" raw="\"species\""
              body[1]: ReturnStatement[146,158]
                argument: Identifier[153,158] name="Array"
        properties[1]: Property[160,177] kind="init"
          key: Identifier[160,172] name="configurable"
          value: Literal[173,177] value=true raw="true"
  body[2]: VariableDeclaration[180,195] kind="var"
    declarations: VariableDeclarator[184,194]
      id: Identifier[184,188] name="list"
      init: ArrayExpression[189,194]
        elements[0]: Literal[190,191] value=4 raw="4"
        elements[1]: Literal[192,193] value=5 raw="5"
  body[3]: ExpressionStatement[195,232]
    expression: CallExpression[195,231]
      callee: MemberExpression[195,206]
        object: Identifier[195,202] name="console"
        property: Identifier[203,206] name="log"
      arguments: MemberExpression[207,230] computed
        object: CallExpression[207,227]
          callee: MemberExpression[207,224]
            object: ArrayExpression[207,218]
              elements[0]: SpreadElement[208,215]
                argument: Identifier[211,215] name="list"
              elements[1]: Literal[216,217] value=2 raw="2"
            property: Identifier[219,224] name="slice"
          arguments: Literal[225,226] value=1 raw="1"
        property: Literal[228,229] value=0 raw="0"
  body[4]: ExpressionStatement[232,282]
    expression: CallExpression[232,281]
      callee: MemberExpression[232,253]
        object: Identifier[232,238] name="Object"
        property: Identifier[239,253] name="defineProperty"
      arguments[0]: Identifier[254,259] name="Array"
      arguments[1]: MemberExpression[260,274]
        object: Identifier[260,266] name="Symbol"
        property: Identifier[267,274] name="species"
      arguments[2]: Identifier[275,280] name="saved"
```

## prints {"mode":"beautify"}: code

```
var saved = Object.getOwnPropertyDescriptor(Array, Symbol.species);
Object.defineProperty(
  Array,
  Symbol.species,
  {
    get: function () {
      console.log("species");
      return Array;
    },
    configurable: true,
  }
);
var list = [4, 5];
console.log([...list, 2].slice(1)[0]);
Object.defineProperty(Array, Symbol.species, saved);
```

## prints {"mode":"minify"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){console.log("species");return Array},configurable:true});var list=[4,5];console.log([...list,2].slice(1)[0]);Object.defineProperty(Array,Symbol.species,saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
var e=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,e);
```

## prints {"mode":"copy"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){console.log("species");return Array},configurable:true});var list=[4,5];console.log([...list,2].slice(1)[0]);Object.defineProperty(Array,Symbol.species,saved);

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"script"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":true,"sourceType":"script"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"module"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,saved);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"module"}: code

```
var e=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,e);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"sourceType":"module"}: code

```
var saved=Object.getOwnPropertyDescriptor(Array,Symbol.species);Object.defineProperty(Array,Symbol.species,{get:function(){return console.log("species"),Array},configurable:!0}),console.log([...[4,5],2].slice(1)[0]),Object.defineProperty(Array,Symbol.species,saved);
```
