## tokenizes: tokens

```
comment[0,81|2,81|0,2]// var[82,85] name[86,91] =[92,93] name[94,98] .[98,99] name[99,102] ;[102,103] var[104,107] name[108,110] ;[110,111] const[112,117] name[118,121] =[122,123] [[124,125] ][125,126] ;[126,127] const[128,133] name[134,137] =[138,139] {[140,141] name[142,147] :[147,148] num[149,150] }[151,152] ;[152,153] const[154,159] name[160,162] =[163,164] ([165,166] name[166,167] )[167,168] =>[169,171] {[172,173] name[176,179] .[179,180] name[180,184] ([184,185] name[185,186] )[186,187] ;[187,188] return[191,197] name[198,199] ;[199,200] }[201,202] ;[202,203] name[204,207] name[208,213] =[214,215] num[216,217] ;[217,218] name[219,224] =[225,226] name[227,232] ([232,233] name[233,238] ,[238,239] num[240,241] )[241,242] ;[242,243] name[244,247] [[247,248] name[248,250] =[251,252] name[253,255] ([255,256] string[256,263|257,262]="value" )[263,264] ][264,265] =[266,267] name[268,273] ([273,274] name[274,277] [[277,278] name[278,280] ][280,281] ,[281,282] name[283,285] ([285,286] num[286,287] )[287,288] )[288,289] ;[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[303,308] ,[308,309] name[310,313] .[313,314] name[314,319] ,[319,320] name[321,326] ([326,327] num[327,328] ,[328,329] name[330,335] ([335,336] num[336,337] ,[337,338] num[339,340] )[340,341] )[341,342] ,[342,343] name[344,349] ([349,350] +/-[350,351] num[351,352] ,[352,353] num[354,355] )[355,356] ,[356,357] name[358,363] ([363,364] name[364,366] ([366,367] num[367,368] )[368,369] ,[369,370] name[371,373] ([373,374] num[374,375] )[375,376] )[376,377] ,[377,378] name[379,384] ([384,385] num[385,386] ,[386,387] +/-[388,389] num[389,390] )[390,391] ,[391,392] ([393,394] name[394,399] =[400,401] name[402,407] ([407,408] name[408,413] ,[413,414] num[415,416] )[416,417] )[417,418] +/-[419,420] num[421,422] ,[422,423] name[424,427] .[427,428] name[428,432] ([432,433] )[433,434] )[434,435] ;[435,436] end=437
```

## parses: tree

```
Program[0,437] sourceType="module"
  body[0]: VariableDeclaration[82,103] kind="var"
    declarations: VariableDeclarator[86,102]
      id: Identifier[86,91] name="__pow"
      init: MemberExpression[94,102]
        object: Identifier[94,98] name="Math"
        property: Identifier[99,102] name="pow"
  body[1]: VariableDeclaration[104,111] kind="var"
    declarations: VariableDeclarator[108,110]
      id: Identifier[108,110] name="_a"
  body[2]: VariableDeclaration[112,127] kind="const"
    declarations: VariableDeclarator[118,126]
      id: Identifier[118,121] name="log"
      init: ArrayExpression[124,126]
  body[3]: VariableDeclaration[128,153] kind="const"
    declarations: VariableDeclarator[134,152]
      id: Identifier[134,137] name="box"
      init: ObjectExpression[140,152]
        properties: Property[142,150] kind="init"
          key: Identifier[142,147] name="value"
          value: Literal[149,150] value=3 raw="3"
  body[4]: VariableDeclaration[154,203] kind="const"
    declarations: VariableDeclarator[160,202]
      id: Identifier[160,162] name="of"
      init: ArrowFunctionExpression[165,202]
        params: Identifier[166,167] name="x"
        body: BlockStatement[172,202]
          body[0]: ExpressionStatement[176,188]
            expression: CallExpression[176,187]
              callee: MemberExpression[176,184]
                object: Identifier[176,179] name="log"
                property: Identifier[180,184] name="push"
              arguments: Identifier[185,186] name="x"
          body[1]: ReturnStatement[191,200]
            argument: Identifier[198,199] name="x"
  body[5]: VariableDeclaration[204,218] kind="let"
    declarations: VariableDeclarator[208,217]
      id: Identifier[208,213] name="count"
      init: Literal[216,217] value=2 raw="2"
  body[6]: ExpressionStatement[219,243]
    expression: AssignmentExpression[219,242] operator="="
      left: Identifier[219,224] name="count"
      right: CallExpression[227,242]
        callee: Identifier[227,232] name="__pow"
        arguments[0]: Identifier[233,238] name="count"
        arguments[1]: Literal[240,241] value=3 raw="3"
  body[7]: ExpressionStatement[244,290]
    expression: AssignmentExpression[244,289] operator="="
      left: MemberExpression[244,265] computed
        object: Identifier[244,247] name="box"
        property: AssignmentExpression[248,264] operator="="
          left: Identifier[248,250] name="_a"
          right: CallExpression[253,264]
            callee: Identifier[253,255] name="of"
            arguments: Literal[256,263] value="value" raw="\"value\""
      right: CallExpression[268,289]
        callee: Identifier[268,273] name="__pow"
        arguments[0]: MemberExpression[274,281] computed
          object: Identifier[274,277] name="box"
          property: Identifier[278,280] name="_a"
        arguments[1]: CallExpression[283,288]
          callee: Identifier[283,285] name="of"
          arguments: Literal[286,287] value=2 raw="2"
  body[8]: ExpressionStatement[291,436]
    expression: CallExpression[291,435]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments[0]: Identifier[303,308] name="count"
      arguments[1]: MemberExpression[310,319]
        object: Identifier[310,313] name="box"
        property: Identifier[314,319] name="value"
      arguments[2]: CallExpression[321,342]
        callee: Identifier[321,326] name="__pow"
        arguments[0]: Literal[327,328] value=2 raw="2"
        arguments[1]: CallExpression[330,341]
          callee: Identifier[330,335] name="__pow"
          arguments[0]: Literal[336,337] value=3 raw="3"
          arguments[1]: Literal[339,340] value=2 raw="2"
      arguments[3]: CallExpression[344,356]
        callee: Identifier[344,349] name="__pow"
        arguments[0]: UnaryExpression[350,352] prefix operator="-"
          argument: Literal[351,352] value=2 raw="2"
        arguments[1]: Literal[354,355] value=2 raw="2"
      arguments[4]: CallExpression[358,377]
        callee: Identifier[358,363] name="__pow"
        arguments[0]: CallExpression[364,369]
          callee: Identifier[364,366] name="of"
          arguments: Literal[367,368] value=2 raw="2"
        arguments[1]: CallExpression[371,376]
          callee: Identifier[371,373] name="of"
          arguments: Literal[374,375] value=5 raw="5"
      arguments[5]: CallExpression[379,391]
        callee: Identifier[379,384] name="__pow"
        arguments[0]: Literal[385,386] value=2 raw="2"
        arguments[1]: UnaryExpression[388,390] prefix operator="-"
          argument: Literal[389,390] value=1 raw="1"
      arguments[6]: BinaryExpression[393,422] operator="+"
        left: AssignmentExpression[394,417] operator="="
          left: Identifier[394,399] name="count"
          right: CallExpression[402,417]
            callee: Identifier[402,407] name="__pow"
            arguments[0]: Identifier[408,413] name="count"
            arguments[1]: Literal[415,416] value=2 raw="2"
        right: Literal[421,422] value=1 raw="1"
      arguments[7]: CallExpression[424,434]
        callee: MemberExpression[424,432]
          object: Identifier[424,427] name="log"
          property: Identifier[428,432] name="join"
```

## prints {"mode":"beautify"}: code

```
var __pow = Math.pow;
var _a;
const log = [];
const box = { value: 3 };
const of = (x) => {
  log.push(x);
  return x;
};
let count = 2;
count = __pow(count, 3);
box[_a = of("value")] = __pow(box[_a], of(2));
console.log(
  count,
  box.value,
  __pow(2, __pow(3, 2)),
  __pow(-2, 2),
  __pow(of(2), of(5)),
  __pow(2, -1),
  (count = __pow(count, 2)) + 1,
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var __pow=Math.pow;var _a;const log=[];const box={value:3};const of=x=>{log.push(x);return x};let count=2;count=__pow(count,3);box[_a=of("value")]=__pow(box[_a],of(2));console.log(count,box.value,__pow(2,__pow(3,2)),__pow(-2,2),__pow(of(2),of(5)),__pow(2,-1),(count=__pow(count,2))+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var __pow=Math.pow,_a;const log=[],box={value:3},of=o=>(log.push(o),o);let count=2;count=__pow(count,3),box[_a=of(`value`)]=__pow(box[_a],of(2)),console.log(count,box.value,__pow(2,__pow(3,2)),__pow(-2,2),__pow(of(2),of(5)),__pow(2,-1),(count=__pow(count,2))+1,log.join());
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var o=Math.pow,a;let e=[],l={value:3},n=o=>(e.push(o),o),t=2;t=o(t,3),l[a=n(`value`)]=o(l[a],n(2)),console.log(t,l.value,o(2,o(3,2)),o(-2,2),o(n(2),n(5)),o(2,-1),(t=o(t,2))+1,e.join());
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var __pow=Math.pow,_a;const log=[],box={value:3},of=x=>(log.push(x),x);let count=2;count=__pow(count,3),box[_a=of("value")]=__pow(box[_a],of(2)),console.log(count,box.value,__pow(2,__pow(3,2)),__pow(-2,2),__pow(of(2),of(5)),__pow(2,-1),(count=__pow(count,2))+1,log.join());
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/exponentiation.js compiled by esbuild 0.27.7, target es2015.
var __pow = Math.pow;
var _a;
const log = [];
const box = { value: 3 };
const of = (x) => {
  log.push(x);
  return x;
};
let count = 2;
count = __pow(count, 3);
box[_a = of("value")] = __pow(box[_a], of(2));
console.log(count, box.value, __pow(2, __pow(3, 2)), __pow(-2, 2), __pow(of(2), of(5)), __pow(2, -1), (count = __pow(count, 2)) + 1, log.join());

```
