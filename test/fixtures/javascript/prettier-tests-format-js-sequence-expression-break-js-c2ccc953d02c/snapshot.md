## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] name[11,20] ,[20,21] name[22,31] ,[31,32] name[33,42] )[42,43] =>[44,46] ([49,50] name[50,73] ([73,74] name[74,83] )[83,84] ,[84,85] name[86,109] ([109,110] name[110,119] )[119,120] ,[120,121] name[121,130] )[130,131] ;[131,132] ([133,134] function[134,142] ([142,143] )[143,144] {[144,145] return[147,153] name[154,173] ,[173,174] name[175,194] ,[194,195] name[196,215] ,[215,216] name[217,236] ;[236,237] }[238,239] )[239,240] ;[240,241] ([242,243] function[243,251] ([251,252] )[252,253] {[253,254] throw[256,261] name[262,281] ,[281,282] name[283,302] ,[302,303] name[304,323] ,[323,324] name[325,344] ;[344,345] }[346,347] )[347,348] ;[348,349] name[350,369] ,[369,370] name[371,390] ,[390,391] name[392,411] ,[411,412] name[413,432] ;[432,433] name[434,435] .[435,436] name[436,440] ([440,441] ([441,442] )[442,443] =>[444,446] ([447,448] name[448,467] ,[467,468] name[469,488] ,[488,489] name[490,509] ,[509,510] name[511,530] )[530,531] )[531,532] ;[532,533] for[534,537] ([538,539] name[539,558] =[559,560] num[561,562] ,[562,563] name[564,583] =[584,585] num[586,587] ,[587,588] name[589,608] =[609,610] num[611,612] ,[612,613] name[614,633] =[634,635] num[636,637] ;[637,638] name[639,643] ;[643,644] name[645,651] )[651,652] {[653,654] }[654,655] ([656,657] name[657,658] =[659,660] name[661,662] ?[663,664] name[665,666] :[667,668] function[669,677] ([677,678] )[678,679] {[680,681] return[682,688] num[689,690] ;[690,691] }[692,693] )[693,694] ,[694,695] ([698,699] name[699,700] =[701,702] name[703,704] ?[705,706] name[707,708] :[709,710] function[711,719] ([719,720] )[720,721] {[722,723] return[724,730] num[731,732] ;[732,733] }[734,735] )[735,736] ,[736,737] ([740,741] name[741,742] =[743,744] name[745,746] ?[747,748] name[749,750] :[751,752] function[753,761] ([761,762] )[762,763] {[764,765] return[766,772] num[773,774] ;[774,775] }[776,777] )[777,778] ,[778,779] ([782,783] name[783,784] =[785,786] name[787,788] ?[789,790] name[791,792] :[793,794] function[795,803] ([803,804] )[804,805] {[806,807] return[808,814] num[815,816] ;[816,817] }[818,819] )[819,820] ,[820,821] ([824,825] name[825,826] =[827,828] name[829,830] ?[831,832] name[833,834] :[835,836] function[837,845] ([845,846] )[846,847] {[848,849] return[850,856] num[857,858] ;[858,859] }[860,861] )[861,862] ;[862,863] end=864
```

## parses: tree

```
Program[0,864] sourceType="module"
  body[0]: VariableDeclaration[0,132] kind="const"
    declarations: VariableDeclarator[6,131]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,131] expression
        params[0]: Identifier[11,20] name="argument1"
        params[1]: Identifier[22,31] name="argument2"
        params[2]: Identifier[33,42] name="argument3"
        body: SequenceExpression[50,130]
          expressions[0]: CallExpression[50,84]
            callee: Identifier[50,73] name="doSomethingWithArgument"
            arguments: Identifier[74,83] name="argument1"
          expressions[1]: CallExpression[86,120]
            callee: Identifier[86,109] name="doSomethingWithArgument"
            arguments: Identifier[110,119] name="argument2"
          expressions[2]: Identifier[121,130] name="argument1"
  body[1]: ExpressionStatement[133,241]
    expression: FunctionExpression[134,239]
      body: BlockStatement[144,239]
        body: ReturnStatement[147,237]
          argument: SequenceExpression[154,236]
            expressions[0]: Identifier[154,173] name="aLongIdentifierName"
            expressions[1]: Identifier[175,194] name="aLongIdentifierName"
            expressions[2]: Identifier[196,215] name="aLongIdentifierName"
            expressions[3]: Identifier[217,236] name="aLongIdentifierName"
  body[2]: ExpressionStatement[242,349]
    expression: FunctionExpression[243,347]
      body: BlockStatement[253,347]
        body: ThrowStatement[256,345]
          argument: SequenceExpression[262,344]
            expressions[0]: Identifier[262,281] name="aLongIdentifierName"
            expressions[1]: Identifier[283,302] name="aLongIdentifierName"
            expressions[2]: Identifier[304,323] name="aLongIdentifierName"
            expressions[3]: Identifier[325,344] name="aLongIdentifierName"
  body[3]: ExpressionStatement[350,433]
    expression: SequenceExpression[350,432]
      expressions[0]: Identifier[350,369] name="aLongIdentifierName"
      expressions[1]: Identifier[371,390] name="aLongIdentifierName"
      expressions[2]: Identifier[392,411] name="aLongIdentifierName"
      expressions[3]: Identifier[413,432] name="aLongIdentifierName"
  body[4]: ExpressionStatement[434,533]
    expression: CallExpression[434,532]
      callee: MemberExpression[434,440]
        object: Identifier[434,435] name="a"
        property: Identifier[436,440] name="then"
      arguments: ArrowFunctionExpression[441,531] expression
        body: SequenceExpression[448,530]
          expressions[0]: Identifier[448,467] name="aLongIdentifierName"
          expressions[1]: Identifier[469,488] name="aLongIdentifierName"
          expressions[2]: Identifier[490,509] name="aLongIdentifierName"
          expressions[3]: Identifier[511,530] name="aLongIdentifierName"
  body[5]: ForStatement[534,655]
    init: SequenceExpression[539,637]
      expressions[0]: AssignmentExpression[539,562] operator="="
        left: Identifier[539,558] name="aLongIdentifierName"
        right: Literal[561,562] value=0 raw="0"
      expressions[1]: AssignmentExpression[564,587] operator="="
        left: Identifier[564,583] name="aLongIdentifierName"
        right: Literal[586,587] value=0 raw="0"
      expressions[2]: AssignmentExpression[589,612] operator="="
        left: Identifier[589,608] name="aLongIdentifierName"
        right: Literal[611,612] value=0 raw="0"
      expressions[3]: AssignmentExpression[614,637] operator="="
        left: Identifier[614,633] name="aLongIdentifierName"
        right: Literal[636,637] value=0 raw="0"
    test: Identifier[639,643] name="test"
    update: Identifier[645,651] name="update"
    body: BlockStatement[653,655]
  body[6]: ExpressionStatement[656,863]
    expression: SequenceExpression[656,862]
      expressions[0]: AssignmentExpression[657,693] operator="="
        left: Identifier[657,658] name="a"
        right: ConditionalExpression[661,693]
          test: Identifier[661,662] name="b"
          consequent: Identifier[665,666] name="c"
          alternate: FunctionExpression[669,693]
            body: BlockStatement[680,693]
              body: ReturnStatement[682,691]
                argument: Literal[689,690] value=0 raw="0"
      expressions[1]: AssignmentExpression[699,735] operator="="
        left: Identifier[699,700] name="a"
        right: ConditionalExpression[703,735]
          test: Identifier[703,704] name="b"
          consequent: Identifier[707,708] name="c"
          alternate: FunctionExpression[711,735]
            body: BlockStatement[722,735]
              body: ReturnStatement[724,733]
                argument: Literal[731,732] value=0 raw="0"
      expressions[2]: AssignmentExpression[741,777] operator="="
        left: Identifier[741,742] name="a"
        right: ConditionalExpression[745,777]
          test: Identifier[745,746] name="b"
          consequent: Identifier[749,750] name="c"
          alternate: FunctionExpression[753,777]
            body: BlockStatement[764,777]
              body: ReturnStatement[766,775]
                argument: Literal[773,774] value=0 raw="0"
      expressions[3]: AssignmentExpression[783,819] operator="="
        left: Identifier[783,784] name="a"
        right: ConditionalExpression[787,819]
          test: Identifier[787,788] name="b"
          consequent: Identifier[791,792] name="c"
          alternate: FunctionExpression[795,819]
            body: BlockStatement[806,819]
              body: ReturnStatement[808,817]
                argument: Literal[815,816] value=0 raw="0"
      expressions[4]: AssignmentExpression[825,861] operator="="
        left: Identifier[825,826] name="a"
        right: ConditionalExpression[829,861]
          test: Identifier[829,830] name="b"
          consequent: Identifier[833,834] name="c"
          alternate: FunctionExpression[837,861]
            body: BlockStatement[848,861]
              body: ReturnStatement[850,859]
                argument: Literal[857,858] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const f =
  (argument1, argument2, argument3) => (
    doSomethingWithArgument(argument1),
    doSomethingWithArgument(argument2),
    argument1
  );
(
  function() {
    return aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName;
  }
);
(
  function() {
    throw aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName;
  }
);
aLongIdentifierName,
aLongIdentifierName,
aLongIdentifierName,
aLongIdentifierName;
a.then(
  () => (
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName,
    aLongIdentifierName
  )
);
for (
  aLongIdentifierName = 0,
  aLongIdentifierName = 0,
  aLongIdentifierName = 0,
  aLongIdentifierName = 0; test; update
) {}
a =
  b ? c : function() {
    return 0;
  },
a =
  b ? c : function() {
    return 0;
  },
a =
  b ? c : function() {
    return 0;
  },
a =
  b ? c : function() {
    return 0;
  },
a =
  b ? c : function() {
    return 0;
  };
```

## prints {"mode":"minify"}: code

```
const f=(argument1,argument2,argument3)=>(doSomethingWithArgument(argument1),doSomethingWithArgument(argument2),argument1);(function(){return aLongIdentifierName,aLongIdentifierName,aLongIdentifierName,aLongIdentifierName});(function(){throw aLongIdentifierName,aLongIdentifierName,aLongIdentifierName,aLongIdentifierName});aLongIdentifierName,aLongIdentifierName,aLongIdentifierName,aLongIdentifierName;a.then(()=>(aLongIdentifierName,aLongIdentifierName,aLongIdentifierName,aLongIdentifierName));for(aLongIdentifierName=0,aLongIdentifierName=0,aLongIdentifierName=0,aLongIdentifierName=0;test;update){}a=b?c:function(){return 0},a=b?c:function(){return 0},a=b?c:function(){return 0},a=b?c:function(){return 0},a=b?c:function(){return 0};
```

## prints {"mode":"copy"}: code

```
const f = (argument1, argument2, argument3) =>
  (doSomethingWithArgument(argument1), doSomethingWithArgument(argument2),argument1);
(function(){
	return aLongIdentifierName, aLongIdentifierName, aLongIdentifierName, aLongIdentifierName;
});
(function(){
	throw aLongIdentifierName, aLongIdentifierName, aLongIdentifierName, aLongIdentifierName;
});
aLongIdentifierName, aLongIdentifierName, aLongIdentifierName, aLongIdentifierName;
a.then(() => (aLongIdentifierName, aLongIdentifierName, aLongIdentifierName, aLongIdentifierName));
for (aLongIdentifierName = 0, aLongIdentifierName = 0, aLongIdentifierName = 0, aLongIdentifierName = 0; test; update) {}
(a = b ? c : function() { return 0; }),
  (a = b ? c : function() { return 0; }),
  (a = b ? c : function() { return 0; }),
  (a = b ? c : function() { return 0; }),
  (a = b ? c : function() { return 0; });

```
