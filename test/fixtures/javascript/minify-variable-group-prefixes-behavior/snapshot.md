## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,30] =[31,32] {[33,34] name[35,42] :[42,43] function[44,52] ([53,54] )[54,55] {[56,57] name[58,64] .[64,65] name[65,69] ([69,70] string[70,75|71,74]="one" )[75,76] ;[76,77] return[78,84] num[85,86] ;[86,87] }[88,89] }[90,91] ;[91,92] var[93,96] name[97,106] =[107,108] {[109,110] name[111,118] :[118,119] function[120,128] ([129,130] )[130,131] {[132,133] name[134,140] .[140,141] name[141,145] ([145,146] string[146,151|147,150]="two" )[151,152] ;[152,153] return[154,160] num[161,162] ;[162,163] }[164,165] }[166,167] ;[167,168] var[169,172] name[173,182] =[183,184] name[185,194] </>/<=/>=[195,197] name[198,207] ;[207,208] var[209,212] name[213,222] =[223,224] name[225,234] </>/<=/>=[235,236] name[237,246] ;[246,247] var[248,251] name[252,263] =[264,265] name[266,275] </>/<=/>=[276,278] name[279,288] ;[288,289] var[290,293] name[294,304] =[305,306] name[307,316] </>/<=/>=[317,318] name[319,328] ;[328,329] var[330,333] name[334,342] =[343,344] name[345,352] .[352,353] name[353,356] ([356,357] name[357,363] .[363,364] name[364,368] ([368,369] string[369,372|370,371]="," )[372,373] ,[373,374] name[375,384] ,[384,385] name[386,395] ,[395,396] name[397,408] ,[408,409] name[410,420] )[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,92] kind="var"
    declarations: VariableDeclarator[21,91]
      id: Identifier[21,30] name="objectOne"
      init: ObjectExpression[33,91]
        properties: Property[35,89] kind="init"
          key: Identifier[35,42] name="valueOf"
          value: FunctionExpression[44,89]
            body: BlockStatement[56,89]
              body[0]: ExpressionStatement[58,77]
                expression: CallExpression[58,76]
                  callee: MemberExpression[58,69]
                    object: Identifier[58,64] name="events"
                    property: Identifier[65,69] name="push"
                  arguments: Literal[70,75] value="one" raw="\"one\""
              body[1]: ReturnStatement[78,87]
                argument: Literal[85,86] value=1 raw="1"
  body[2]: VariableDeclaration[93,168] kind="var"
    declarations: VariableDeclarator[97,167]
      id: Identifier[97,106] name="objectTwo"
      init: ObjectExpression[109,167]
        properties: Property[111,165] kind="init"
          key: Identifier[111,118] name="valueOf"
          value: FunctionExpression[120,165]
            body: BlockStatement[132,165]
              body[0]: ExpressionStatement[134,153]
                expression: CallExpression[134,152]
                  callee: MemberExpression[134,145]
                    object: Identifier[134,140] name="events"
                    property: Identifier[141,145] name="push"
                  arguments: Literal[146,151] value="two" raw="\"two\""
              body[1]: ReturnStatement[154,163]
                argument: Literal[161,162] value=2 raw="2"
  body[3]: VariableDeclaration[169,208] kind="var"
    declarations: VariableDeclarator[173,207]
      id: Identifier[173,182] name="resultOne"
      init: BinaryExpression[185,207] operator="<="
        left: Identifier[185,194] name="objectOne"
        right: Identifier[198,207] name="objectTwo"
  body[4]: VariableDeclaration[209,247] kind="var"
    declarations: VariableDeclarator[213,246]
      id: Identifier[213,222] name="resultTwo"
      init: BinaryExpression[225,246] operator="<"
        left: Identifier[225,234] name="objectOne"
        right: Identifier[237,246] name="objectTwo"
  body[5]: VariableDeclaration[248,289] kind="var"
    declarations: VariableDeclarator[252,288]
      id: Identifier[252,263] name="resultThree"
      init: BinaryExpression[266,288] operator=">="
        left: Identifier[266,275] name="objectOne"
        right: Identifier[279,288] name="objectTwo"
  body[6]: VariableDeclaration[290,329] kind="var"
    declarations: VariableDeclarator[294,328]
      id: Identifier[294,304] name="resultFour"
      init: BinaryExpression[307,328] operator=">"
        left: Identifier[307,316] name="objectOne"
        right: Identifier[319,328] name="objectTwo"
  body[7]: VariableDeclaration[330,422] kind="var"
    declarations: VariableDeclarator[334,421]
      id: Identifier[334,342] name="finished"
      init: CallExpression[345,421]
        callee: MemberExpression[345,356]
          object: Identifier[345,352] name="console"
          property: Identifier[353,356] name="log"
        arguments[0]: CallExpression[357,373]
          callee: MemberExpression[357,368]
            object: Identifier[357,363] name="events"
            property: Identifier[364,368] name="join"
          arguments: Literal[369,372] value="," raw="\",\""
        arguments[1]: Identifier[375,384] name="resultOne"
        arguments[2]: Identifier[386,395] name="resultTwo"
        arguments[3]: Identifier[397,408] name="resultThree"
        arguments[4]: Identifier[410,420] name="resultFour"
```

## prints {"mode":"beautify"}: code

```
var events = [];
var objectOne = {
  valueOf: function () {
    events.push("one");
    return 1;
  },
};
var objectTwo = {
  valueOf: function () {
    events.push("two");
    return 2;
  },
};
var resultOne = objectOne <= objectTwo;
var resultTwo = objectOne < objectTwo;
var resultThree = objectOne >= objectTwo;
var resultFour = objectOne > objectTwo;
var finished =
  console.log(events.join(","), resultOne, resultTwo, resultThree, resultFour);
```

## prints {"mode":"minify"}: code

```
var events=[];var objectOne={valueOf:function(){events.push("one");return 1}};var objectTwo={valueOf:function(){events.push("two");return 2}};var resultOne=objectOne<=objectTwo;var resultTwo=objectOne<objectTwo;var resultThree=objectOne>=objectTwo;var resultFour=objectOne>objectTwo;var finished=console.log(events.join(","),resultOne,resultTwo,resultThree,resultFour);
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
var events=[];var objectOne={valueOf:function(){events.push("one");return 1}};var objectTwo={valueOf:function(){events.push("two");return 2}};var resultOne=objectOne<=objectTwo;var resultTwo=objectOne<objectTwo;var resultThree=objectOne>=objectTwo;var resultFour=objectOne>objectTwo;var finished=console.log(events.join(","),resultOne,resultTwo,resultThree,resultFour);
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true,"join_vars":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
var events=[],objectOne={valueOf:function(){events.push("one");return 1}},objectTwo={valueOf:function(){events.push("two");return 2}},resultOne=objectOne<=objectTwo,resultTwo=objectOne<objectTwo,resultThree=objectOne>=objectTwo,resultFour=objectOne>objectTwo,finished=console.log(events.join(","),resultOne,resultTwo,resultThree,resultFour);
```

## prints {"mode":"copy"}: code

```
var events = [];
var objectOne = { valueOf: function () { events.push("one"); return 1; } };
var objectTwo = { valueOf: function () { events.push("two"); return 2; } };
var resultOne = objectOne <= objectTwo;
var resultTwo = objectOne < objectTwo;
var resultThree = objectOne >= objectTwo;
var resultFour = objectOne > objectTwo;
var finished = console.log(events.join(","), resultOne, resultTwo, resultThree, resultFour);

```
