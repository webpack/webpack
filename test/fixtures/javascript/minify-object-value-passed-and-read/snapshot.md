## tokenizes: tokens

```
comment[0,74|2,74|0,2]// var[75,78] name[79,84] =[85,86] {[87,88] name[89,90] :[90,91] num[92,93] ,[93,94] name[95,96] :[96,97] {[98,99] name[100,101] :[101,102] num[103,104] }[105,106] }[107,108] ;[108,109] const[110,115] name[116,120] =[121,122] ([123,124] name[124,129] )[129,130] =>[131,133] {[134,135] name[137,142] .[142,143] name[143,144] =[145,146] num[147,148] ;[148,149] return[151,157] name[158,162] .[162,163] name[163,172] ([172,173] name[173,178] )[178,179] ;[179,180] }[181,182] ;[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,201] .[201,202] name[202,203] ,[203,204] name[205,209] ([209,210] name[210,215] .[215,216] name[216,217] )[217,218] ,[218,219] name[220,225] .[225,226] name[226,227] .[227,228] name[228,229] +/-[230,231] num[232,233] )[233,234] ;[234,235] var[236,239] name[240,244] =[245,246] {[247,248] name[249,250] :[250,251] {[252,253] name[254,255] :[255,256] num[257,258] }[259,260] }[261,262] ;[262,263] name[264,271] .[271,272] name[272,275] ([275,276] name[276,280] ([280,281] name[281,285] .[285,286] name[286,287] )[287,288] )[288,289] ;[289,290] const[291,296] name[297,302] =[303,304] ([305,306] )[306,307] =>[308,310] {[311,312] const[314,319] name[320,324] =[325,326] {[327,328] name[329,330] :[330,331] {[332,333] name[334,335] :[335,336] num[337,338] }[339,340] ,[340,341] name[342,343] :[343,344] num[345,346] }[347,348] ;[348,349] return[351,357] [[358,359] name[359,363] ([363,364] name[364,368] .[368,369] name[369,370] )[370,371] ,[371,372] name[373,377] .[377,378] name[378,379] .[379,380] name[380,381] ,[381,382] name[383,387] .[387,388] name[388,389] ][389,390] .[390,391] name[391,395] ([395,396] )[396,397] ;[397,398] }[399,400] ;[400,401] name[402,409] .[409,410] name[410,413] ([413,414] name[414,419] ([419,420] )[420,421] )[421,422] ;[422,423] end=424
```

## parses: tree

```
Program[0,424] sourceType="module"
  body[0]: VariableDeclaration[75,109] kind="var"
    declarations: VariableDeclarator[79,108]
      id: Identifier[79,84] name="store"
      init: ObjectExpression[87,108]
        properties[0]: Property[89,93] kind="init"
          key: Identifier[89,90] name="a"
          value: Literal[92,93] value=1 raw="1"
        properties[1]: Property[95,106] kind="init"
          key: Identifier[95,96] name="b"
          value: ObjectExpression[98,106]
            properties: Property[100,104] kind="init"
              key: Identifier[100,101] name="c"
              value: Literal[103,104] value=2 raw="2"
  body[1]: VariableDeclaration[110,183] kind="const"
    declarations: VariableDeclarator[116,182]
      id: Identifier[116,120] name="show"
      init: ArrowFunctionExpression[123,182]
        params: Identifier[124,129] name="value"
        body: BlockStatement[134,182]
          body[0]: ExpressionStatement[137,149]
            expression: AssignmentExpression[137,148] operator="="
              left: MemberExpression[137,144]
                object: Identifier[137,142] name="value"
                property: Identifier[143,144] name="c"
              right: Literal[147,148] value=5 raw="5"
          body[1]: ReturnStatement[151,180]
            argument: CallExpression[158,179]
              callee: MemberExpression[158,172]
                object: Identifier[158,162] name="JSON"
                property: Identifier[163,172] name="stringify"
              arguments: Identifier[173,178] name="value"
  body[2]: ExpressionStatement[184,235]
    expression: CallExpression[184,234]
      callee: MemberExpression[184,195]
        object: Identifier[184,191] name="console"
        property: Identifier[192,195] name="log"
      arguments[0]: MemberExpression[196,203]
        object: Identifier[196,201] name="store"
        property: Identifier[202,203] name="a"
      arguments[1]: CallExpression[205,218]
        callee: Identifier[205,209] name="show"
        arguments: MemberExpression[210,217]
          object: Identifier[210,215] name="store"
          property: Identifier[216,217] name="b"
      arguments[2]: BinaryExpression[220,233] operator="+"
        left: MemberExpression[220,229]
          object: MemberExpression[220,227]
            object: Identifier[220,225] name="store"
            property: Identifier[226,227] name="b"
          property: Identifier[228,229] name="c"
        right: Literal[232,233] value=1 raw="1"
  body[3]: VariableDeclaration[236,263] kind="var"
    declarations: VariableDeclarator[240,262]
      id: Identifier[240,244] name="once"
      init: ObjectExpression[247,262]
        properties: Property[249,260] kind="init"
          key: Identifier[249,250] name="b"
          value: ObjectExpression[252,260]
            properties: Property[254,258] kind="init"
              key: Identifier[254,255] name="c"
              value: Literal[257,258] value=2 raw="2"
  body[4]: ExpressionStatement[264,290]
    expression: CallExpression[264,289]
      callee: MemberExpression[264,275]
        object: Identifier[264,271] name="console"
        property: Identifier[272,275] name="log"
      arguments: CallExpression[276,288]
        callee: Identifier[276,280] name="show"
        arguments: MemberExpression[281,287]
          object: Identifier[281,285] name="once"
          property: Identifier[286,287] name="b"
  body[5]: VariableDeclaration[291,401] kind="const"
    declarations: VariableDeclarator[297,400]
      id: Identifier[297,302] name="local"
      init: ArrowFunctionExpression[305,400]
        body: BlockStatement[311,400]
          body[0]: VariableDeclaration[314,349] kind="const"
            declarations: VariableDeclarator[320,348]
              id: Identifier[320,324] name="held"
              init: ObjectExpression[327,348]
                properties[0]: Property[329,340] kind="init"
                  key: Identifier[329,330] name="b"
                  value: ObjectExpression[332,340]
                    properties: Property[334,338] kind="init"
                      key: Identifier[334,335] name="c"
                      value: Literal[337,338] value=2 raw="2"
                properties[1]: Property[342,346] kind="init"
                  key: Identifier[342,343] name="d"
                  value: Literal[345,346] value=1 raw="1"
          body[1]: ReturnStatement[351,398]
            argument: CallExpression[358,397]
              callee: MemberExpression[358,395]
                object: ArrayExpression[358,390]
                  elements[0]: CallExpression[359,371]
                    callee: Identifier[359,363] name="show"
                    arguments: MemberExpression[364,370]
                      object: Identifier[364,368] name="held"
                      property: Identifier[369,370] name="b"
                  elements[1]: MemberExpression[373,381]
                    object: MemberExpression[373,379]
                      object: Identifier[373,377] name="held"
                      property: Identifier[378,379] name="b"
                    property: Identifier[380,381] name="c"
                  elements[2]: MemberExpression[383,389]
                    object: Identifier[383,387] name="held"
                    property: Identifier[388,389] name="d"
                property: Identifier[391,395] name="join"
  body[6]: ExpressionStatement[402,423]
    expression: CallExpression[402,422]
      callee: MemberExpression[402,413]
        object: Identifier[402,409] name="console"
        property: Identifier[410,413] name="log"
      arguments: CallExpression[414,421]
        callee: Identifier[414,419] name="local"
```

## prints {"mode":"beautify"}: code

```
var store = { a: 1, b: { c: 2 } };
const show = (value) => {
  value.c = 5;
  return JSON.stringify(value);
};
console.log(store.a, show(store.b), store.b.c + 1);
var once = { b: { c: 2 } };
console.log(show(once.b));
const local = () => {
  const held = { b: { c: 2 }, d: 1 };
  return [show(held.b), held.b.c, held.d].join();
};
console.log(local());
```

## prints {"mode":"minify"}: code

```
var store={a:1,b:{c:2}};const show=value=>{value.c=5;return JSON.stringify(value)};console.log(store.a,show(store.b),store.b.c+1);var once={b:{c:2}};console.log(show(once.b));const local=()=>{const held={b:{c:2},d:1};return[show(held.b),held.b.c,held.d].join()};console.log(local());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var store={a:1,b:{c:2}};const show=value=>(value.c=5,JSON.stringify(value));console.log(store.a,show(store.b),store.b.c+1);var once={b:{c:2}};console.log(show(once.b));const local=()=>{let held_b={c:2};return[show(held_b),held_b.c,1].join()};console.log(local());
```

## prints {"mode":"minify","ecma":2020,"compress":{"passes":2},"mangle":true}: code

```
var store={a:1,b:{c:2}};const show=o=>(o.c=5,JSON.stringify(o));console.log(store.a,show(store.b),store.b.c+1);var once={b:{c:2}};console.log(show(once.b));const local=()=>{let o={c:2};return[show(o),o.c,1].join()};console.log(local());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"toplevel":true}: code

```
var t={a:1,b:{c:2}};let n=t=>(t.c=5,JSON.stringify(t));console.log(t.a,n(t.b),t.b.c+1);console.log(n({c:2}));console.log((()=>{let t={c:2};return[n(t),t.c,1].join()})());
```

## prints {"mode":"copy"}: code

```
// A value passed off an object stays there where another read reaches it.
var store = { a: 1, b: { c: 2 } };
const show = (value) => {
	value.c = 5;
	return JSON.stringify(value);
};
console.log(store.a, show(store.b), store.b.c + 1);
var once = { b: { c: 2 } };
console.log(show(once.b));
const local = () => {
	const held = { b: { c: 2 }, d: 1 };
	return [show(held.b), held.b.c, held.d].join();
};
console.log(local());

```
