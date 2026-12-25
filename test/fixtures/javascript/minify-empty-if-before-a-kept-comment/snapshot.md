## tokenizes: tokens

```
comment[0,62|2,62|0,2]// const[63,68] name[69,72] =[73,74] [[75,76] ][76,77] ;[77,78] const[79,84] name[85,89] =[90,91] ([92,93] name[93,98] )[98,99] =>[100,102] {[103,104] name[106,109] .[109,110] name[110,114] ([114,115] name[115,120] )[120,121] ;[121,122] return[124,130] {[131,132] name[133,138] }[139,140] ;[140,141] }[142,143] ;[143,144] const[145,150] name[151,155] =[156,157] ([158,159] name[159,164] )[164,165] =>[166,168] ([169,170] {[170,171] name[172,176] :[176,177] ([178,179] )[179,180] =>[181,183] name[184,189] ,[189,190] name[191,196] }[197,198] )[198,199] ;[199,200] name[201,205] ([205,206] string[206,214|207,213]="before" )[214,215] ;[215,216] if[217,219] ([220,221] name[221,224] .[224,225] name[225,231] </>/<=/>=[232,233] num[234,237] )[237,238] ;[238,239] comment[240,251|242,249|240,242]/* ;[251,252] name[253,257] ([257,258] string[258,265|259,264]="after" )[265,266] ;[266,267] if[268,270] ([271,272] name[272,275] .[275,276] name[276,282] </>/<=/>=[283,284] num[285,288] )[288,289] comment[290,303|292,301|290,292]/* name[304,308] ([308,309] num[309,310] )[310,311] ;[311,312] comment[313,329|315,327|313,315]/* comment[330,343|332,341|330,332]/* name[344,348] ([348,349] num[349,350] )[350,351] ;[351,352] name[353,360] .[360,361] name[361,364] ([364,365] name[365,368] .[368,369] name[369,373] ([373,374] )[374,375] ,[375,376] name[377,381] ([381,382] num[382,383] )[383,384] .[384,385] name[385,390] )[390,391] ;[391,392] end=393
```

## parses: tree

```
Program[0,393] sourceType="module"
  body[0]: VariableDeclaration[63,78] kind="const"
    declarations: VariableDeclarator[69,77]
      id: Identifier[69,72] name="log"
      init: ArrayExpression[75,77]
  body[1]: VariableDeclaration[79,144] kind="const"
    declarations: VariableDeclarator[85,143]
      id: Identifier[85,89] name="mark"
      init: ArrowFunctionExpression[92,143]
        params: Identifier[93,98] name="value"
        body: BlockStatement[103,143]
          body[0]: ExpressionStatement[106,122]
            expression: CallExpression[106,121]
              callee: MemberExpression[106,114]
                object: Identifier[106,109] name="log"
                property: Identifier[110,114] name="push"
              arguments: Identifier[115,120] name="value"
          body[1]: ReturnStatement[124,141]
            argument: ObjectExpression[131,140]
              properties: Property[133,138] shorthand kind="init"
                key: Identifier[133,138] name="value"
                value: Identifier[133,138] name="value"
  body[2]: VariableDeclaration[145,200] kind="const"
    declarations: VariableDeclarator[151,199]
      id: Identifier[151,155] name="made"
      init: ArrowFunctionExpression[158,199] expression
        params: Identifier[159,164] name="value"
        body: ObjectExpression[170,198]
          properties[0]: Property[172,189] kind="init"
            key: Identifier[172,176] name="self"
            value: ArrowFunctionExpression[178,189] expression
              body: Identifier[184,189] name="value"
          properties[1]: Property[191,196] shorthand kind="init"
            key: Identifier[191,196] name="value"
            value: Identifier[191,196] name="value"
  body[3]: ExpressionStatement[201,216]
    expression: CallExpression[201,215]
      callee: Identifier[201,205] name="mark"
      arguments: Literal[206,214] value="before" raw="\"before\""
  body[4]: IfStatement[217,239]
    test: BinaryExpression[221,237] operator=">"
      left: MemberExpression[221,231]
        object: Identifier[221,224] name="log"
        property: Identifier[225,231] name="length"
      right: Literal[234,237] value=100 raw="100"
    consequent: EmptyStatement[238,239]
  body[5]: EmptyStatement[251,252]
  body[6]: ExpressionStatement[253,267]
    expression: CallExpression[253,266]
      callee: Identifier[253,257] name="mark"
      arguments: Literal[258,265] value="after" raw="\"after\""
  body[7]: IfStatement[268,312]
    test: BinaryExpression[272,288] operator=">"
      left: MemberExpression[272,282]
        object: Identifier[272,275] name="log"
        property: Identifier[276,282] name="length"
      right: Literal[285,288] value=100 raw="100"
    consequent: ExpressionStatement[304,312]
      expression: CallExpression[304,311]
        callee: Identifier[304,308] name="made"
        arguments: Literal[309,310] value=1 raw="1"
  body[8]: ExpressionStatement[344,352]
    expression: CallExpression[344,351]
      callee: Identifier[344,348] name="made"
      arguments: Literal[349,350] value=2 raw="2"
  body[9]: ExpressionStatement[353,392]
    expression: CallExpression[353,391]
      callee: MemberExpression[353,364]
        object: Identifier[353,360] name="console"
        property: Identifier[361,364] name="log"
      arguments[0]: CallExpression[365,375]
        callee: MemberExpression[365,373]
          object: Identifier[365,368] name="log"
          property: Identifier[369,373] name="join"
      arguments[1]: MemberExpression[377,390]
        object: CallExpression[377,384]
          callee: Identifier[377,381] name="made"
          arguments: Literal[382,383] value=3 raw="3"
        property: Identifier[385,390] name="value"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const mark = (value) => {
  log.push(value);
  return { value: value };
};
const made = (value) => ({ self: () => value, value: value });
mark("before");
if (log.length > 100) ;
mark("after");
if (log.length > 100) made(1);
made(2);
console.log(log.join(), made(3).value);
```

## prints {"mode":"minify"}: code

```
const log=[];const mark=value=>{log.push(value);return{value:value}};const made=value=>({self:()=>value,value:value});mark("before");if(log.length>100);mark("after");if(log.length>100)made(1);made(2);console.log(log.join(),made(3).value);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],mark=value=>(log.push(value),{value:value}),made=value=>({self:()=>value,value:value});mark("before");log.length>100;
/*! kept */mark("after");log.length>100;
/*! also kept */console.log(log.join(),made(3).value);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
let e=[],l=l=>(e.push(l),{value:l}),a=e=>({self:()=>e,value:e});l("before");e.length>100;
/*! kept */l("after");e.length>100;
/*! also kept */console.log(e.join(),a(3).value);
```

## prints {"mode":"copy"}: code

```
// An `if` left empty before a kept comment is its test alone.
const log = [];
const mark = (value) => {
	log.push(value);
	return { value };
};
const made = (value) => ({ self: () => value, value });
mark("before");
if (log.length > 100);
/*! kept */;
mark("after");
if (log.length > 100) /*@__PURE__*/ made(1);
/*! also kept */ /*@__PURE__*/ made(2);
console.log(log.join(), made(3).value);

```
