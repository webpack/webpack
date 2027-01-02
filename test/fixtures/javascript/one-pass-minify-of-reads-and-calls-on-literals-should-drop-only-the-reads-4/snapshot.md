## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ,[12,13] name[14,19] =[20,21] null[22,26] ,[26,27] name[28,33] ;[33,34] function[35,43] name[44,51] ([51,52] )[52,53] {[54,55] name[56,59] .[59,60] name[60,64] ([64,65] string[65,74|66,73]="factory" )[74,75] ;[75,76] return[77,83] {[84,85] }[85,86] ;[86,87] }[88,89] try[90,93] {[94,95] name[96,101] .[101,102] name[102,103] ;[103,104] }[105,106] catch[107,112] ([113,114] name[114,115] )[115,116] {[117,118] name[119,122] .[122,123] name[123,127] ([127,128] name[128,129] .[129,130] name[130,134] )[134,135] ;[135,136] }[137,138] try[139,142] {[143,144] name[145,150] .[150,151] name[151,152] ;[152,153] }[154,155] catch[156,161] ([162,163] name[163,164] )[164,165] {[166,167] name[168,171] .[171,172] name[172,176] ([176,177] name[177,178] .[178,179] name[179,183] )[183,184] ;[184,185] }[186,187] name[188,195] ([195,196] )[196,197] [[197,198] {[198,199] name[200,208] :[208,209] function[210,218] ([219,220] )[220,221] {[222,223] name[224,227] .[227,228] name[228,232] ([232,233] string[233,238|234,237]="key" )[238,239] ;[239,240] return[241,247] string[248,251|249,250]="k" ;[251,252] }[253,254] }[255,256] ][256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,274] .[274,275] name[275,279] ([279,280] )[280,281] )[281,282] ;[282,283] end=284
```

## parses: tree

```
Program[0,284] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations[0]: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
    declarations[1]: VariableDeclarator[14,26]
      id: Identifier[14,19] name="value"
      init: Literal[22,26] raw="null"
    declarations[2]: VariableDeclarator[28,33]
      id: Identifier[28,33] name="other"
  body[1]: FunctionDeclaration[35,89]
    id: Identifier[44,51] name="factory"
    body: BlockStatement[54,89]
      body[0]: ExpressionStatement[56,76]
        expression: CallExpression[56,75]
          callee: MemberExpression[56,64]
            object: Identifier[56,59] name="log"
            property: Identifier[60,64] name="push"
          arguments: Literal[65,74] value="factory" raw="\"factory\""
      body[1]: ReturnStatement[77,87]
        argument: ObjectExpression[84,86]
  body[2]: TryStatement[90,138]
    block: BlockStatement[94,106]
      body: ExpressionStatement[96,104]
        expression: MemberExpression[96,103]
          object: Identifier[96,101] name="value"
          property: Identifier[102,103] name="x"
    handler: CatchClause[107,138]
      param: Identifier[114,115] name="e"
      body: BlockStatement[117,138]
        body: ExpressionStatement[119,136]
          expression: CallExpression[119,135]
            callee: MemberExpression[119,127]
              object: Identifier[119,122] name="log"
              property: Identifier[123,127] name="push"
            arguments: MemberExpression[128,134]
              object: Identifier[128,129] name="e"
              property: Identifier[130,134] name="name"
  body[3]: TryStatement[139,187]
    block: BlockStatement[143,155]
      body: ExpressionStatement[145,153]
        expression: MemberExpression[145,152]
          object: Identifier[145,150] name="other"
          property: Identifier[151,152] name="y"
    handler: CatchClause[156,187]
      param: Identifier[163,164] name="e"
      body: BlockStatement[166,187]
        body: ExpressionStatement[168,185]
          expression: CallExpression[168,184]
            callee: MemberExpression[168,176]
              object: Identifier[168,171] name="log"
              property: Identifier[172,176] name="push"
            arguments: MemberExpression[177,183]
              object: Identifier[177,178] name="e"
              property: Identifier[179,183] name="name"
  body[4]: ExpressionStatement[188,258]
    expression: MemberExpression[188,257] computed
      object: CallExpression[188,197]
        callee: Identifier[188,195] name="factory"
      property: ObjectExpression[198,256]
        properties: Property[200,254] kind="init"
          key: Identifier[200,208] name="toString"
          value: FunctionExpression[210,254]
            body: BlockStatement[222,254]
              body[0]: ExpressionStatement[224,240]
                expression: CallExpression[224,239]
                  callee: MemberExpression[224,232]
                    object: Identifier[224,227] name="log"
                    property: Identifier[228,232] name="push"
                  arguments: Literal[233,238] value="key" raw="\"key\""
              body[1]: ReturnStatement[241,252]
                argument: Literal[248,251] value="k" raw="\"k\""
  body[5]: ExpressionStatement[259,283]
    expression: CallExpression[259,282]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments: CallExpression[271,281]
        callee: MemberExpression[271,279]
          object: Identifier[271,274] name="log"
          property: Identifier[275,279] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [], value = null, other;
function factory() {
  log.push("factory");
  return {};
}
try {
  value.x;
} catch (e) {
  log.push(e.name);
}
try {
  other.y;
} catch (e) {
  log.push(e.name);
}
factory()[
  {
    toString: function () {
      log.push("key");
      return "k";
    },
  }
];
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[],value=null,other;function factory(){log.push("factory");return{}}try{value.x}catch(e){log.push(e.name)}try{other.y}catch(e){log.push(e.name)}factory()[{toString:function(){log.push("key");return"k"}}];console.log(log.join());
```

## prints {"mode":"minify","compress":{"pure_getters":true,"pure_conversions":false,"toplevel":true},"mangle":false}: code

```
var log=[],other;try{null.x}catch(e){log.push(e.name)}try{other.y}catch(e){log.push(e.name)}(log.push("factory"),{})[{toString:function(){return log.push("key"),"k"}}],console.log(log.join());
```

## prints {"mode":"minify","compress":{"pure_getters":true,"toplevel":true},"mangle":false}: code

```
var log=[],other;try{null.x}catch(e){log.push(e.name)}try{other.y}catch(e){log.push(e.name)}(log.push("factory"),{})[{toString:function(){return log.push("key"),"k"}}],console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [], value = null, other; function factory() { log.push("factory"); return {}; } try { value.x; } catch (e) { log.push(e.name); } try { other.y; } catch (e) { log.push(e.name); } factory()[{ toString: function () { log.push("key"); return "k"; } }]; console.log(log.join());

```
