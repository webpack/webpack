## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] comment[17,27|19,25|17,19]/* {[28,29] return[31,37] {[38,39] name[40,46] ([46,47] )[47,48] comment[49,61|51,59|49,51]/* {[62,63] return[64,70] this[71,75] ;[75,76] }[77,78] }[79,80] ;[80,81] }[82,83] const[84,89] name[90,96] =[97,98] ([99,100] name[100,101] )[101,102] comment[103,114|105,112|103,105]/* =>[115,117] {[118,119] for[121,124] ([125,126] comment[126,136|128,134|126,128]/* ;[136,137] ;[137,138] )[138,139] comment[140,150|142,148|140,142]/* {[151,152] return[153,159] name[160,161] ;[161,162] }[163,164] }[165,166] ;[166,167] if[168,170] comment[171,179|173,177|171,173]/* ([180,181] name[181,186] )[186,187] {[188,189] switch[191,197] comment[198,210|200,208|198,200]/* ([211,212] name[212,218] )[218,219] {[220,221] case[222,226] num[227,228] comment[229,239|231,237|229,231]/* :[239,240] name[241,248] .[248,249] name[249,252] ([252,253] num[253,254] )[254,255] ;[255,256] break[257,262] ;[262,263] case[264,268] num[269,270] :[270,271] name[272,279] .[279,280] name[280,283] ([283,284] num[284,285] )[285,286] ;[286,287] }[288,289] }[290,291] name[292,299] .[299,300] name[300,303] ([303,304] ([304,305] comment[305,316|307,314|305,307]/* name[317,322] )[322,323] ([323,324] )[324,325] comment[326,336|328,334|326,328]/* ,[336,337] name[338,344] ([344,345] comment[345,359|347,357|345,347]/* num[360,361] )[361,362] )[362,363] ;[363,364] comment[365,372|367,372|365,367]// name[373,380] .[380,381] name[381,384] ([384,385] comment[385,397|387,395|385,387]/* comment[398,413|400,411|398,400]/* name[414,419] comment[420,431|422,429|420,422]/* ([432,433] )[433,434] )[434,435] ;[435,436] name[437,444] .[444,445] name[445,448] ([448,449] function[449,457] ([458,459] )[459,460] comment[461,472|463,470|461,463]/* {[473,474] return[475,481] ([482,483] )[483,484] comment[485,496|487,494|485,487]/* =>[497,499] name[500,505] ([505,506] )[506,507] comment[508,517|510,515|508,510]/* ;[517,518] }[519,520] )[520,521] ;[521,522] end=523
```

## parses: tree

```
Program[0,523] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,14] name="first"
    body: BlockStatement[28,83]
      body: ReturnStatement[31,81]
        argument: ObjectExpression[38,80]
          properties: Property[40,78] method kind="init"
            key: Identifier[40,46] name="method"
            value: FunctionExpression[46,78]
              body: BlockStatement[62,78]
                body: ReturnStatement[64,76]
                  argument: ThisExpression[71,75]
  body[1]: VariableDeclaration[84,167] kind="const"
    declarations: VariableDeclarator[90,166]
      id: Identifier[90,96] name="second"
      init: ArrowFunctionExpression[99,166]
        params: Identifier[100,101] name="a"
        body: BlockStatement[118,166]
          body: ForStatement[121,164]
            body: BlockStatement[151,164]
              body: ReturnStatement[153,162]
                argument: Identifier[160,161] name="a"
  body[2]: IfStatement[168,291]
    test: Identifier[181,186] name="first"
    consequent: BlockStatement[188,291]
      body: SwitchStatement[191,289]
        discriminant: Identifier[212,218] name="second"
        cases[0]: SwitchCase[222,263]
          test: Literal[227,228] value=1 raw="1"
          consequent[0]: ExpressionStatement[241,256]
            expression: CallExpression[241,255]
              callee: MemberExpression[241,252]
                object: Identifier[241,248] name="console"
                property: Identifier[249,252] name="log"
              arguments: Literal[253,254] value=1 raw="1"
          consequent[1]: BreakStatement[257,263]
        cases[1]: SwitchCase[264,287]
          test: Literal[269,270] value=2 raw="2"
          consequent: ExpressionStatement[272,287]
            expression: CallExpression[272,286]
              callee: MemberExpression[272,283]
                object: Identifier[272,279] name="console"
                property: Identifier[280,283] name="log"
              arguments: Literal[284,285] value=2 raw="2"
  body[3]: ExpressionStatement[292,364]
    expression: CallExpression[292,363]
      callee: MemberExpression[292,303]
        object: Identifier[292,299] name="console"
        property: Identifier[300,303] name="log"
      arguments[0]: CallExpression[304,325]
        callee: Identifier[317,322] name="first"
      arguments[1]: CallExpression[338,362]
        callee: Identifier[338,344] name="second"
        arguments: Literal[360,361] value=2 raw="2"
  body[4]: ExpressionStatement[373,436]
    expression: CallExpression[373,435]
      callee: MemberExpression[373,384]
        object: Identifier[373,380] name="console"
        property: Identifier[381,384] name="log"
      arguments: CallExpression[414,434]
        callee: Identifier[414,419] name="first"
  body[5]: ExpressionStatement[437,522]
    expression: CallExpression[437,521]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments: FunctionExpression[449,520]
        body: BlockStatement[473,520]
          body: ReturnStatement[475,518]
            argument: ArrowFunctionExpression[482,507] expression
              body: CallExpression[500,507]
                callee: Identifier[500,505] name="first"
```

## prints {"mode":"beautify"}: code

```
function first() {
  return {
    method() {
      return this;
    },
  };
}
const second = (a) => {
  for (;;) {
    return a;
  }
};
if (first) {
  switch (second) {
    case 1:
      console.log(1);
      break;
    case 2:
      console.log(2);
  }
}
console.log(first(), second(2));
console.log(first());
console.log(function () {
  return () => first();
});
```

## prints {"mode":"minify"}: code

```
function first(){return{method(){return this}}}const second=a=>{for(;;){return a}};if(first){switch(second){case 1:console.log(1);break;case 2:console.log(2)}}console.log(first(),second(2));console.log(first());console.log(function(){return()=>first()});
```

## prints {"mode":"minify","format":{"comments":"all"}}: code

```
/* body */function first(){/* method */return{method(){return this}}}/* arrow */const second=a=>{/* head */for(;;)/* loop */{return a}};/* if */if(first){/* switch */switch(second){case 1/* case */:console.log(1);break;case 2:console.log(2)}}console.log(/* group */first()/* last */,second(/* argument */2));// line
console.log(/* before */first/* after */());/* outer */console.log(function(){/* inner */return()=>first()/* end */});
```

## prints {"mode":"minify","format":{"comments":"some"}}: code

```
function first(){return{method(){return this}}}const second=a=>{for(;;){return a}};if(first){switch(second){case 1:console.log(1);break;case 2:console.log(2)}}console.log(first(),second(2));console.log(first());console.log(function(){return()=>first()});
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
/* body */function first(){/* method */return{method(){return this}}}/* arrow */const second=a=>{/* head */for(;;)/* loop */{return a}};/* if */ /* switch */if(first)switch(second){case 1/* case */:console.log(1);break;case 2:console.log(2)}console.log(/* group */first()/* last */,second(/* argument */2));// line
console.log(/* before */first/* after */());/* outer */console.log(function(){/* inner */return()=>first()/* end */});
```

## prints {"mode":"beautify","format":{"comments":"all"}}: code

```
/* body */
function first() {
  /* method */
  return {
    method() {
      return this;
    },
  };
}
/* arrow */
const second = (a) => {
  /* head */
  for (;;) /* loop */{
    return a;
  }
};
/* if */
if (first) {
  /* switch */
  switch (second) {
    case 1/* case */:
      console.log(1);
      break;
    case 2:
      console.log(2);
  }
}
console.log(/* group */first()/* last */, second(/* argument */2)); // line
console.log(/* before */first/* after */());
/* outer */
console.log(function () {
  /* inner */
  return () => first()/* end */;
});
```

## prints {"mode":"copy"}: code

```
function first() /* body */ {
	return { method() /* method */ { return this; } };
}
const second = (a) /* arrow */ => {
	for (/* head */;;) /* loop */ { return a; }
};
if /* if */ (first) {
	switch /* switch */ (second) { case 1 /* case */: console.log(1); break; case 2: console.log(2); }
}
console.log((/* group */ first)() /* last */, second(/* argument */ 2)); // line
console.log(/* before */ /* @__PURE__ */ first /* after */ ());
console.log(function () /* outer */ { return () /* inner */ => first() /* end */; });

```
