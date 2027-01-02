## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] name[11,13] [[14,15] num[15,16] ,[16,17] num[18,19] ][19,20] )[20,21] ([22,23] name[23,24] =[25,26] num[27,28] )[28,29] ,[29,30] name[31,38] .[38,39] name[39,42] ([42,43] name[43,44] )[44,45] ;[45,46] for[47,50] ([51,52] name[52,55] name[56,57] in[58,60] {[61,62] name[63,64] :[64,65] num[66,67] }[68,69] )[69,70] ([71,72] name[72,73] =[74,75] num[76,77] )[77,78] ,[78,79] name[80,87] .[87,88] name[88,91] ([91,92] name[92,93] )[93,94] ;[94,95] var[96,99] name[100,103] =[104,105] [[106,107] ][107,108] ;[108,109] for[110,113] ([114,115] name[115,118] name[119,120] name[121,123] [[124,125] num[125,126] ,[126,127] num[128,129] ][129,130] )[130,131] {[132,133] name[135,136] =[137,138] name[139,140] +/-[141,142] num[143,144] ;[144,145] name[147,150] .[150,151] name[151,155] ([155,156] ([156,157] )[157,158] =>[159,161] name[162,163] )[163,164] ;[164,165] }[166,167] name[168,175] .[175,176] name[176,179] ([179,180] name[180,183] .[183,184] name[184,187] ([187,188] ([188,189] name[189,191] )[191,192] =>[193,195] name[196,198] ([198,199] )[199,200] )[200,201] .[201,202] name[202,206] ([206,207] )[207,208] )[208,209] ;[209,210] try[211,214] {[215,216] for[218,221] ([222,223] name[223,226] name[227,228] name[229,231] name[232,238] .[238,239] name[239,243] ([243,244] [[244,245] name[245,246] ][246,247] )[247,248] )[248,249] name[250,257] .[257,258] name[258,261] ([261,262] name[262,263] )[263,264] ;[264,265] }[266,267] catch[268,273] ([274,275] name[275,280] )[280,281] {[282,283] name[285,292] .[292,293] name[293,296] ([296,297] name[297,302] .[302,303] name[303,307] )[307,308] ;[308,309] }[310,311] end=312
```

## parses: tree

```
Program[0,312] sourceType="module"
  body[0]: ForOfStatement[0,46]
    left: VariableDeclaration[5,10] kind="let"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="a"
    right: ArrayExpression[14,20]
      elements[0]: Literal[15,16] value=5 raw="5"
      elements[1]: Literal[18,19] value=6 raw="6"
    body: ExpressionStatement[22,46]
      expression: SequenceExpression[22,45]
        expressions[0]: AssignmentExpression[23,28] operator="="
          left: Identifier[23,24] name="a"
          right: Literal[27,28] value=1 raw="1"
        expressions[1]: CallExpression[31,45]
          callee: MemberExpression[31,42]
            object: Identifier[31,38] name="console"
            property: Identifier[39,42] name="log"
          arguments: Identifier[43,44] name="a"
  body[1]: ForInStatement[47,95]
    left: VariableDeclaration[52,57] kind="let"
      declarations: VariableDeclarator[56,57]
        id: Identifier[56,57] name="a"
    right: ObjectExpression[61,69]
      properties: Property[63,67] kind="init"
        key: Identifier[63,64] name="x"
        value: Literal[66,67] value=1 raw="1"
    body: ExpressionStatement[71,95]
      expression: SequenceExpression[71,94]
        expressions[0]: AssignmentExpression[72,77] operator="="
          left: Identifier[72,73] name="a"
          right: Literal[76,77] value=2 raw="2"
        expressions[1]: CallExpression[80,94]
          callee: MemberExpression[80,91]
            object: Identifier[80,87] name="console"
            property: Identifier[88,91] name="log"
          arguments: Identifier[92,93] name="a"
  body[2]: VariableDeclaration[96,109] kind="var"
    declarations: VariableDeclarator[100,108]
      id: Identifier[100,103] name="fns"
      init: ArrayExpression[106,108]
  body[3]: ForOfStatement[110,167]
    left: VariableDeclaration[115,120] kind="let"
      declarations: VariableDeclarator[119,120]
        id: Identifier[119,120] name="a"
    right: ArrayExpression[124,130]
      elements[0]: Literal[125,126] value=5 raw="5"
      elements[1]: Literal[128,129] value=6 raw="6"
    body: BlockStatement[132,167]
      body[0]: ExpressionStatement[135,145]
        expression: AssignmentExpression[135,144] operator="="
          left: Identifier[135,136] name="a"
          right: BinaryExpression[139,144] operator="+"
            left: Identifier[139,140] name="a"
            right: Literal[143,144] value=1 raw="1"
      body[1]: ExpressionStatement[147,165]
        expression: CallExpression[147,164]
          callee: MemberExpression[147,155]
            object: Identifier[147,150] name="fns"
            property: Identifier[151,155] name="push"
          arguments: ArrowFunctionExpression[156,163] expression
            body: Identifier[162,163] name="a"
  body[4]: ExpressionStatement[168,210]
    expression: CallExpression[168,209]
      callee: MemberExpression[168,179]
        object: Identifier[168,175] name="console"
        property: Identifier[176,179] name="log"
      arguments: CallExpression[180,208]
        callee: MemberExpression[180,206]
          object: CallExpression[180,201]
            callee: MemberExpression[180,187]
              object: Identifier[180,183] name="fns"
              property: Identifier[184,187] name="map"
            arguments: ArrowFunctionExpression[188,200] expression
              params: Identifier[189,191] name="fn"
              body: CallExpression[196,200]
                callee: Identifier[196,198] name="fn"
          property: Identifier[202,206] name="join"
  body[5]: TryStatement[211,311]
    block: BlockStatement[215,267]
      body: ForOfStatement[218,265]
        left: VariableDeclaration[223,228] kind="let"
          declarations: VariableDeclarator[227,228]
            id: Identifier[227,228] name="v"
        right: CallExpression[232,248]
          callee: MemberExpression[232,243]
            object: Identifier[232,238] name="Object"
            property: Identifier[239,243] name="keys"
          arguments: ArrayExpression[244,247]
            elements: Identifier[245,246] name="v"
        body: ExpressionStatement[250,265]
          expression: CallExpression[250,264]
            callee: MemberExpression[250,261]
              object: Identifier[250,257] name="console"
              property: Identifier[258,261] name="log"
            arguments: Identifier[262,263] name="v"
    handler: CatchClause[268,311]
      param: Identifier[275,280] name="error"
      body: BlockStatement[282,311]
        body: ExpressionStatement[285,309]
          expression: CallExpression[285,308]
            callee: MemberExpression[285,296]
              object: Identifier[285,292] name="console"
              property: Identifier[293,296] name="log"
            arguments: MemberExpression[297,307]
              object: Identifier[297,302] name="error"
              property: Identifier[303,307] name="name"
```

## prints {"mode":"beautify"}: code

```
for (let a of [5, 6]) a = 1, console.log(a);
for (let a in { x: 1 }) a = 2, console.log(a);
var fns = [];
for (let a of [5, 6]) {
  a = a + 1;
  fns.push(() => a);
}
console.log(fns.map((fn) => fn()).join());
try {
  for (let v of Object.keys([v])) console.log(v);
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
for(let a of[5,6])a=1,console.log(a);for(let a in{x:1})a=2,console.log(a);var fns=[];for(let a of[5,6]){a=a+1;fns.push(()=>a)}console.log(fns.map(fn=>fn()).join());try{for(let v of Object.keys([v]))console.log(v)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
for(let a of[5,6])console.log(1);for(let a in{x:1})console.log(2);var fns=[];for(let a of[5,6])a+=1,fns.push(()=>a);console.log(fns.map(fn=>fn()).join());try{for(let v of Object.keys([v]))console.log(v)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":true}: code

```
for(let o of[5,6])console.log(1);for(let o in{x:1})console.log(2);var fns=[];for(let o of[5,6])o+=1,fns.push(()=>o);console.log(fns.map(o=>o()).join());try{for(let o of Object.keys([o]))console.log(o)}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
for (let a of [5, 6]) (a = 1), console.log(a);
for (let a in { x: 1 }) (a = 2), console.log(a);
var fns = [];
for (let a of [5, 6]) {
	a = a + 1;
	fns.push(() => a);
}
console.log(fns.map((fn) => fn()).join());
try {
	for (let v of Object.keys([v])) console.log(v);
} catch (error) {
	console.log(error.name);
}

```
