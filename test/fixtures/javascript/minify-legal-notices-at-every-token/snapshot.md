## tokenizes: tokens

```
import[0,6] comment[7,20|9,18|7,9]/* {[21,22] name[23,27] }[28,29] comment[30,41|32,39|30,32]/* name[42,46] string[47,53|48,52]="path" ;[53,54] function[55,63] name[64,69] ([69,70] )[70,71] comment[72,83|74,81|72,74]/* {[84,85] return[87,93] {[94,95] name[96,102] ([102,103] )[103,104] comment[105,118|107,116|105,107]/* {[119,120] return[121,127] this[128,132] ;[132,133] }[134,135] }[136,137] ;[137,138] }[139,140] const[141,146] name[147,153] =[154,155] ([156,157] name[157,158] )[158,159] comment[160,172|162,170|160,162]/* =>[173,175] {[176,177] for[179,182] ([183,184] comment[184,195|186,193|184,186]/* ;[195,196] ;[196,197] )[197,198] comment[199,210|201,208|199,201]/* {[211,212] return[213,219] name[220,221] ;[221,222] }[223,224] }[225,226] ;[226,227] class[228,233] name[234,239] {[240,241] name[242,247] comment[248,260|250,258|248,250]/* =[261,262] num[263,264] ;[264,265] }[266,267] try[268,271] {[272,273] name[274,280] ([280,281] )[281,282] ;[282,283] }[284,285] catch[286,291] comment[292,304|294,302|292,294]/* ([305,306] name[306,311] )[311,312] {[313,314] name[315,319] ([319,320] name[320,325] )[325,326] ;[326,327] }[328,329] if[330,332] comment[333,342|335,340|333,335]/* ([343,344] comment[344,364|346,362|344,346]/* name[365,370] )[370,371] {[372,373] switch[375,381] comment[382,395|384,393|382,384]/* ([396,397] name[397,403] )[403,404] {[405,406] case[407,411] num[412,413] comment[414,425|416,423|414,416]/* :[425,426] name[427,431] ([431,432] )[432,433] ;[433,434] break[435,440] ;[440,441] case[442,446] num[447,448] :[448,449] name[450,455] ([455,456] )[456,457] ;[457,458] }[459,460] }[461,462] name[463,470] .[470,471] name[471,474] ([474,475] name[475,480] ([480,481] )[481,482] )[482,483] ;[483,484] name[485,492] .[492,493] name[493,496] comment[497,510|499,508|497,499]/* ([511,512] comment[512,522|514,520|512,514]/* comment[523,538|525,536|523,525]/* ([539,540] ([540,541] name[541,547] ([547,548] num[548,549] )[549,550] )[550,551] )[551,552] comment[553,565|555,563|553,555]/* ,[565,566] new[567,570] name[571,576] ([576,577] )[577,578] comment[579,590|581,588|579,581]/* )[590,591] ;[591,592] comment[593,614|595,614|593,595]// name[615,622] comment[623,634|625,632|623,625]/* .[635,636] name[636,639] ([639,640] comment[640,653|642,651|640,642]/* function[654,662] ([663,664] )[664,665] comment[666,678|668,676|666,668]/* {[679,680] return[681,687] comment[688,700|690,698|688,690]/* name[701,706] ([706,707] )[707,708] comment[709,719|711,717|709,711]/* ;[719,720] }[721,722] )[722,723] ;[723,724] export[725,731] comment[732,745|734,743|732,734]/* {[746,747] name[748,753] comment[754,765|756,763|754,756]/* name[766,768] comment[769,778|771,776|769,771]/* name[779,786] }[787,788] ;[788,789] end=790
```

## parses: tree

```
Program[0,790] sourceType="module"
  body[0]: ImportDeclaration[0,54]
    specifiers: ImportSpecifier[23,27]
      imported: Identifier[23,27] name="join"
      local: Identifier[23,27] name="join"
    source: Literal[47,53] value="path" raw="\"path\""
  body[1]: FunctionDeclaration[55,140]
    id: Identifier[64,69] name="first"
    body: BlockStatement[84,140]
      body: ReturnStatement[87,138]
        argument: ObjectExpression[94,137]
          properties: Property[96,135] method kind="init"
            key: Identifier[96,102] name="method"
            value: FunctionExpression[102,135]
              body: BlockStatement[119,135]
                body: ReturnStatement[121,133]
                  argument: ThisExpression[128,132]
  body[2]: VariableDeclaration[141,227] kind="const"
    declarations: VariableDeclarator[147,226]
      id: Identifier[147,153] name="second"
      init: ArrowFunctionExpression[156,226]
        params: Identifier[157,158] name="a"
        body: BlockStatement[176,226]
          body: ForStatement[179,224]
            body: BlockStatement[211,224]
              body: ReturnStatement[213,222]
                argument: Identifier[220,221] name="a"
  body[3]: ClassDeclaration[228,267]
    id: Identifier[234,239] name="Third"
    body: ClassBody[240,267]
      body: PropertyDefinition[242,265]
        key: Identifier[242,247] name="value"
        value: Literal[263,264] value=1 raw="1"
  body[4]: TryStatement[268,329]
    block: BlockStatement[272,285]
      body: ExpressionStatement[274,283]
        expression: CallExpression[274,282]
          callee: Identifier[274,280] name="second"
    handler: CatchClause[286,329]
      param: Identifier[306,311] name="error"
      body: BlockStatement[313,329]
        body: ExpressionStatement[315,327]
          expression: CallExpression[315,326]
            callee: Identifier[315,319] name="join"
            arguments: Identifier[320,325] name="error"
  body[5]: IfStatement[330,462]
    test: Identifier[365,370] name="first"
    consequent: BlockStatement[372,462]
      body: SwitchStatement[375,460]
        discriminant: Identifier[397,403] name="second"
        cases[0]: SwitchCase[407,441]
          test: Literal[412,413] value=1 raw="1"
          consequent[0]: ExpressionStatement[427,434]
            expression: CallExpression[427,433]
              callee: Identifier[427,431] name="join"
          consequent[1]: BreakStatement[435,441]
        cases[1]: SwitchCase[442,458]
          test: Literal[447,448] value=2 raw="2"
          consequent: ExpressionStatement[450,458]
            expression: CallExpression[450,457]
              callee: Identifier[450,455] name="first"
  body[6]: ExpressionStatement[463,484]
    expression: CallExpression[463,483]
      callee: MemberExpression[463,474]
        object: Identifier[463,470] name="console"
        property: Identifier[471,474] name="log"
      arguments: CallExpression[475,482]
        callee: Identifier[475,480] name="first"
  body[7]: ExpressionStatement[485,592]
    expression: CallExpression[485,591]
      callee: MemberExpression[485,496]
        object: Identifier[485,492] name="console"
        property: Identifier[493,496] name="log"
      arguments[0]: CallExpression[541,550]
        callee: Identifier[541,547] name="second"
        arguments: Literal[548,549] value=2 raw="2"
      arguments[1]: NewExpression[567,578]
        callee: Identifier[571,576] name="Third"
  body[8]: ExpressionStatement[615,724]
    expression: CallExpression[615,723]
      callee: MemberExpression[615,639]
        object: Identifier[615,622] name="console"
        property: Identifier[636,639] name="log"
      arguments: FunctionExpression[654,722]
        body: BlockStatement[679,722]
          body: ReturnStatement[681,720]
            argument: CallExpression[701,708]
              callee: Identifier[701,706] name="first"
  body[9]: ExportNamedDeclaration[725,789]
    specifiers: ExportSpecifier[748,786]
      local: Identifier[748,753] name="first"
      exported: Identifier[779,786] name="renamed"
```

## prints {"mode":"beautify"}: code

```
import { join } from "path";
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
class Third {
  value=1;
}
try {
  second();
} catch (error) {
  join(error);
}
if (first) {
  switch (second) {
    case 1:
      join();
      break;
    case 2:
      first();
  }
}
console.log(first());
console.log(second(2), new Third());
console.log(function () {
  return first();
});
export { first as renamed };
```

## prints {"mode":"minify"}: code

```
import{join}from"path";function first(){return{method(){return this}}}const second=a=>{for(;;){return a}};class Third{value=1}try{second()}catch(error){join(error)}if(first){switch(second){case 1:join();break;case 2:first()}}console.log(first());console.log(second(2),new Third);console.log(function(){return first()});export{first as renamed};
```

## prints {"mode":"minify","format":{"comments":"some"}}: code

```
/*! import */ /*! from */import{join}from"path";/*! body */function first(){/*! method */return{method(){return this}}}/*! arrow */const second=a=>{/*! head */for(;;)/*! loop */{return a}};/*! field */class Third{value=1}/*! catch */try{second()}catch(error){join(error)}/*! if */if(/* @license inner */first){/*! switch */switch(second){case 1/*! case */:join();break;case 2:first()}}console.log(first());console.log/*! merged */(/*! two */ /*! together */second(2)/*! after */,new Third/*! last */);
// @license of a line
/*! inner */console.log(/*! nested */function(){/*! value */return first()/*! end */});/*! export */ /*! as */export{first/*! name */as renamed};
```

## prints {"mode":"minify","format":{"comments":false}}: code

```
import{join}from"path";function first(){return{method(){return this}}}const second=a=>{for(;;){return a}};class Third{value=1}try{second()}catch(error){join(error)}if(first){switch(second){case 1:join();break;case 2:first()}}console.log(first());console.log(second(2),new Third);console.log(function(){return first()});export{first as renamed};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
/*! import */ /*! from */import{join}from"path";/*! body */function first(){/*! method */return{method(){return this}}}/*! arrow */let second=a=>{/*! head */for(;;)/*! loop */{return a}};/*! field */class Third{value=1}/*! catch */try{second()}catch(error){join(error)}/*! if */ /*! switch */if(/* @license inner */first)switch(second){case 1/*! case */:join();break;case 2:first()}console.log(first()),console.log/*! merged */(/*! two */ /*! together */second(2)/*! after */,new Third/*! last */);
// @license of a line
/*! inner */console.log(/*! nested */function(){/*! value */return first()/*! end */});/*! export */ /*! as */export{first/*! name */as renamed};
```

## prints {"mode":"beautify","format":{"comments":"some"}}: code

```
/*! import */ /*! from */
import { join } from "path";
/*! body */
function first() {
  /*! method */
  return {
    method() {
      return this;
    },
  };
}
/*! arrow */
const second = (a) => {
  /*! head */
  for (;;) /*! loop */{
    return a;
  }
};
/*! field */
class Third {
  value=1;
}
/*! catch */
try {
  second();
} catch (error) {
  join(error);
}
/*! if */
if (/* @license inner */first) {
  /*! switch */
  switch (second) {
    case 1/*! case */:
      join();
      break;
    case 2:
      first();
  }
}
console.log(first());
console.log/*! merged */(
  /*! two */ /*! together */second(2)/*! after */,
  new Third()/*! last */
);
// @license of a line
/*! inner */
console.log(
  /*! nested */function () {
    /*! value */
    return first()/*! end */;
  }
);
/*! export */ /*! as */
export { first/*! name */ as renamed };
```

## prints {"mode":"copy"}: code

```
import /*! import */ { join } /*! from */ from "path";
function first() /*! body */ {
	return { method() /*! method */ { return this; } };
}
const second = (a) /*! arrow */ => {
	for (/*! head */;;) /*! loop */ { return a; }
};
class Third { value /*! field */ = 1; }
try { second(); } catch /*! catch */ (error) { join(error); }
if /*! if */ (/* @license inner */ first) {
	switch /*! switch */ (second) { case 1 /*! case */: join(); break; case 2: first(); }
}
console.log(first());
console.log /*! merged */ (/*! two */ /*! together */ ((second(2))) /*! after */, new Third() /*! last */);
// @license of a line
console /* plain */ .log(/*! nested */ function () /*! inner */ { return /*! value */ first() /*! end */; });
export /*! export */ { first /*! name */ as /*! as */ renamed };

```
