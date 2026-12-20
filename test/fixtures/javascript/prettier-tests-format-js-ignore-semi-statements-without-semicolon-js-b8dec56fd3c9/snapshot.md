## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] comment[17,35|19,35|17,19]// name[38,41] comment[44,62|46,62|44,46]// name[65,68] ;[68,69] comment[73,91|75,91|73,75]// return[94,100] name[101,104] comment[107,125|109,125|107,109]// return[128,134] name[135,138] ;[138,139] comment[143,161|145,161|143,145]// throw[164,169] name[170,173] comment[176,194|178,194|176,178]// throw[197,202] name[203,206] ;[206,207] comment[211,229|213,229|211,213]// do[232,234] {[234,235] }[235,236] while[236,241] ([241,242] num[242,243] )[243,244] comment[247,265|249,265|247,249]// do[268,270] {[270,271] }[271,272] while[272,277] ([277,278] num[278,279] )[279,280] ;[280,281] }[282,283] function[285,293] name[294,297] ([297,298] )[298,299] {[300,301] comment[304,322|306,322|304,306]// string[325,337|326,336]="use strict" }[338,339] function[340,348] name[349,352] ([352,353] )[353,354] {[355,356] comment[359,377|361,377|359,361]// string[380,392|381,391]="use strict" ;[392,393] }[394,395] comment[397,415|399,415|397,399]// import[416,422] string[423,428|424,427]="foo" comment[429,447|431,447|429,431]// import[448,454] string[455,460|456,459]="foo" ;[460,461] name[463,466] name[467,471] ,[471,472] name[473,477] comment[478,496|480,496|478,480]// export[497,503] {[504,505] name[505,509] }[509,510] comment[511,529|513,529|511,513]// export[530,536] {[537,538] name[538,542] }[542,543] ;[543,544] end=545
```

## parses: tree

```
Program[0,545] sourceType="module"
  body[0]: FunctionDeclaration[0,283]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,283]
      body[0]: ExpressionStatement[38,41]
        expression: Identifier[38,41] name="foo"
      body[1]: ExpressionStatement[65,69]
        expression: Identifier[65,68] name="foo"
      body[2]: ReturnStatement[94,104]
        argument: Identifier[101,104] name="foo"
      body[3]: ReturnStatement[128,139]
        argument: Identifier[135,138] name="foo"
      body[4]: ThrowStatement[164,173]
        argument: Identifier[170,173] name="foo"
      body[5]: ThrowStatement[197,207]
        argument: Identifier[203,206] name="foo"
      body[6]: DoWhileStatement[232,244]
        body: BlockStatement[234,236]
        test: Literal[242,243] value=0 raw="0"
      body[7]: DoWhileStatement[268,281]
        body: BlockStatement[270,272]
        test: Literal[278,279] value=0 raw="0"
  body[1]: FunctionDeclaration[285,339]
    id: Identifier[294,297] name="a11"
    body: BlockStatement[300,339]
      body: ExpressionStatement[325,337] directive="use strict"
        expression: Literal[325,337] value="use strict" raw="\"use strict\""
  body[2]: FunctionDeclaration[340,395]
    id: Identifier[349,352] name="a12"
    body: BlockStatement[355,395]
      body: ExpressionStatement[380,393] directive="use strict"
        expression: Literal[380,392] value="use strict" raw="\"use strict\""
  body[3]: ImportDeclaration[416,428]
    source: Literal[423,428] value="foo" raw="\"foo\""
  body[4]: ImportDeclaration[448,461]
    source: Literal[455,460] value="foo" raw="\"foo\""
  body[5]: VariableDeclaration[463,477] kind="let"
    declarations[0]: VariableDeclarator[467,471]
      id: Identifier[467,471] name="foo1"
    declarations[1]: VariableDeclarator[473,477]
      id: Identifier[473,477] name="foo2"
  body[6]: ExportNamedDeclaration[497,510]
    specifiers: ExportSpecifier[505,509]
      local: Identifier[505,509] name="foo1"
      exported: Identifier[505,509] name="foo1"
  body[7]: ExportNamedDeclaration[530,544]
    specifiers: ExportSpecifier[538,542]
      local: Identifier[538,542] name="foo2"
      exported: Identifier[538,542] name="foo2"
```

## prints {"mode":"beautify"}: code

```
function a() {
  foo;
  foo;
  return foo;
  return foo;
  throw foo;
  throw foo;
  do {} while (0);
  do {} while (0);
}

function a11() {
  "use strict";
}
function a12() {
  "use strict";
}
import "foo";
import "foo";

let foo1, foo2;
export { foo1 };
export { foo2 };
```

## prints {"mode":"minify"}: code

```
function a(){foo;foo;return foo;return foo;throw foo;throw foo;do{}while(0);do{}while(0)}function a11(){"use strict"}function a12(){"use strict"}import"foo";import"foo";let foo1,foo2;export{foo1};export{foo2};
```

## prints {"mode":"copy"}: code

```
function a() {
  // prettier-ignore
  foo
  // prettier-ignore
  foo;

  // prettier-ignore
  return foo
  // prettier-ignore
  return foo;

  // prettier-ignore
  throw foo
  // prettier-ignore
  throw foo;

  // prettier-ignore
  do{}while(0)
  // prettier-ignore
  do{}while(0);
}

function a11() {
  // prettier-ignore
  "use strict"
}
function a12() {
  // prettier-ignore
  "use strict";
}

// prettier-ignore
import "foo"
// prettier-ignore
import "foo";

let foo1, foo2
// prettier-ignore
export {foo1}
// prettier-ignore
export {foo2};

```
