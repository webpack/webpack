## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] ([13,14] )[14,15] comment[16,26|18,26|16,18]// {[29,30] }[33,34] name[38,39] ([39,40] )[40,41] comment[42,52|44,52|42,44]// {[55,56] comment[61,71|63,71|61,63]// }[74,75] name[79,80] ([80,81] )[81,82] comment[83,93|85,93|83,85]// {[96,97] name[102,106] ([106,107] )[107,108] }[111,112] name[116,127] ([127,128] )[128,129] comment[130,150|132,150|130,132]// {[153,154] }[154,155] name[159,165] name[166,178] ([178,179] )[179,180] comment[181,196|183,196|181,183]// {[199,200] }[200,201] name[205,208] name[209,215] ([215,216] )[216,217] comment[218,233|220,233|218,220]// {[236,237] }[237,238] }[239,240] const[242,247] name[248,250] =[251,252] {[253,254] name[257,258] ([258,259] )[259,260] comment[261,272|263,272|261,263]// {[275,276] }[279,280] ,[280,281] name[285,286] ([286,287] )[287,288] comment[289,300|291,300|289,291]// {[303,304] comment[309,319|311,319|309,311]// }[322,323] ,[323,324] name[328,329] ([329,330] )[330,331] comment[332,343|334,343|332,334]// {[346,347] name[352,356] ([356,357] )[357,358] }[361,362] }[363,364] function[366,374] name[375,376] ([376,377] )[377,378] comment[379,404|381,404|379,381]// {[405,406] comment[411,421|413,421|411,413]// }[422,423] function[425,433] name[434,435] ([435,436] )[436,437] comment[438,463|440,463|438,440]// {[464,465] }[466,467] function[469,477] name[478,479] ([479,480] )[480,481] comment[482,507|484,507|482,484]// {[508,509] name[514,518] ([518,519] )[519,520] }[521,522] name[524,525] =[526,527] [[528,529] function[532,540] name[541,542] ([542,543] )[543,544] comment[545,569|547,569|545,547]// {[572,573] comment[580,590|582,590|580,582]// }[593,594] ,[594,595] function[599,607] name[608,609] ([609,610] )[610,611] comment[612,636|614,636|612,614]// {[639,640] }[643,644] ,[644,645] function[649,657] name[658,659] ([659,660] )[660,661] comment[662,686|664,686|662,664]// {[689,690] name[697,701] ([701,702] )[702,703] }[706,707] ,[707,708] ][709,710] end=711
```

## parses: tree

```
Program[0,711] sourceType="module"
  body[0]: ClassDeclaration[0,240]
    id: Identifier[6,7] name="x"
    body: ClassBody[8,240]
      body[0]: MethodDefinition[12,34] kind="method"
        key: Identifier[12,13] name="a"
        value: FunctionExpression[13,34]
          body: BlockStatement[29,34]
      body[1]: MethodDefinition[38,75] kind="method"
        key: Identifier[38,39] name="b"
        value: FunctionExpression[39,75]
          body: BlockStatement[55,75]
      body[2]: MethodDefinition[79,112] kind="method"
        key: Identifier[79,80] name="c"
        value: FunctionExpression[80,112]
          body: BlockStatement[96,112]
            body: ExpressionStatement[102,108]
              expression: CallExpression[102,108]
                callee: Identifier[102,106] name="call"
      body[3]: MethodDefinition[116,155] kind="constructor"
        key: Identifier[116,127] name="constructor"
        value: FunctionExpression[127,155]
          body: BlockStatement[153,155]
      body[4]: MethodDefinition[159,201] static kind="method"
        key: Identifier[166,178] name="staticMethod"
        value: FunctionExpression[178,201]
          body: BlockStatement[199,201]
      body[5]: MethodDefinition[205,238] kind="get"
        key: Identifier[209,215] name="getter"
        value: FunctionExpression[215,238]
          body: BlockStatement[236,238]
  body[1]: VariableDeclaration[242,364] kind="const"
    declarations: VariableDeclarator[248,364]
      id: Identifier[248,250] name="x2"
      init: ObjectExpression[253,364]
        properties[0]: Property[257,280] method kind="init"
          key: Identifier[257,258] name="a"
          value: FunctionExpression[258,280]
            body: BlockStatement[275,280]
        properties[1]: Property[285,323] method kind="init"
          key: Identifier[285,286] name="b"
          value: FunctionExpression[286,323]
            body: BlockStatement[303,323]
        properties[2]: Property[328,362] method kind="init"
          key: Identifier[328,329] name="c"
          value: FunctionExpression[329,362]
            body: BlockStatement[346,362]
              body: ExpressionStatement[352,358]
                expression: CallExpression[352,358]
                  callee: Identifier[352,356] name="call"
  body[2]: FunctionDeclaration[366,423]
    id: Identifier[375,376] name="a"
    body: BlockStatement[405,423]
  body[3]: FunctionDeclaration[425,467]
    id: Identifier[434,435] name="b"
    body: BlockStatement[464,467]
  body[4]: FunctionDeclaration[469,522]
    id: Identifier[478,479] name="c"
    body: BlockStatement[508,522]
      body: ExpressionStatement[514,520]
        expression: CallExpression[514,520]
          callee: Identifier[514,518] name="call"
  body[5]: ExpressionStatement[524,710]
    expression: AssignmentExpression[524,710] operator="="
      left: Identifier[524,525] name="a"
      right: ArrayExpression[528,710]
        elements[0]: FunctionExpression[532,594]
          id: Identifier[541,542] name="a"
          body: BlockStatement[572,594]
        elements[1]: FunctionExpression[599,644]
          id: Identifier[608,609] name="b"
          body: BlockStatement[639,644]
        elements[2]: FunctionExpression[649,707]
          id: Identifier[658,659] name="c"
          body: BlockStatement[689,707]
            body: ExpressionStatement[697,703]
              expression: CallExpression[697,703]
                callee: Identifier[697,701] name="call"
```

## prints {"mode":"beautify"}: code

```
class x {
  a() {}
  b() {}
  c() {
    call();
  }
  constructor() {}
  static staticMethod() {}
  get getter() {}
}
const x2 =
  {
    a() {},
    b() {},
    c() {
      call();
    }
  };
function a() {}
function b() {}
function c() {
  call();
}
a =
  [
    function a() {},
    function b() {},
    function c() {
      call();
    }
  ];
```

## prints {"mode":"minify"}: code

```
class x{a(){}b(){}c(){call()}constructor(){}static staticMethod(){}get getter(){}}const x2={a(){},b(){},c(){call()}};function a(){}function b(){}function c(){call()}a=[function a(){},function b(){},function c(){call()}];
```

## prints {"mode":"copy"}: code

```
class x {
  a() // class 1
  {
  }

  b() // class 2
  {
    // comment
  }

  c() // class 3
  {
    call()
  }

  constructor() // class constructor
  {}

  static staticMethod() // class static
  {}

  get getter() // class getter
  {}
}

const x2 = {
  a() // object 1
  {
  },

  b() // object 2
  {
    // comment
  },

  c() // object 3
  {
    call()
  }
}

function a() // function declaration 1
{
    // comment
}

function b() // function declaration 1
{
}

function c() // function declaration 1
{
    call()
}

a = [
  function a() // function expression 1
  {
      // comment
  },

  function b() // function expression 1
  {
  },

  function c() // function expression 1
  {
      call()
  },
]

```
