## tokenizes: tokens

```
name[0,7] ([7,8] [[13,14] string[23,31|24,30]="jquery" ,[31,32] string[41,64|42,63]="common/global.context" ,[64,65] string[74,92|75,91]="common/log.event" ,[92,93] string[102,123|103,122]="some_project/square" ,[123,124] string[133,157|134,156]="some_project/rectangle" ,[157,158] string[167,190|168,189]="some_project/triangle" ,[190,191] string[200,221|201,220]="some_project/circle" ,[221,222] string[231,250|232,249]="some_project/star" ,[250,251] ][256,257] ,[257,258] function[263,271] ([271,272] name[272,273] ,[273,274] name[275,282] ,[282,283] name[284,295] ,[295,296] name[297,303] ,[303,304] name[305,314] ,[314,315] name[316,324] ,[324,325] name[326,332] ,[332,333] name[334,338] )[338,339] {[340,341] name[351,358] .[358,359] name[359,362] ([362,363] string[363,374|364,373]="some code" )[374,375] }[380,381] )[382,383] ;[383,384] name[386,392] ([392,393] [[398,399] string[408,416|409,415]="jquery" ,[416,417] string[426,449|427,448]="common/global.context" ,[449,450] string[459,477|460,476]="common/log.event" ,[477,478] string[487,508|488,507]="some_project/square" ,[508,509] string[518,542|519,541]="some_project/rectangle" ,[542,543] string[552,575|553,574]="some_project/triangle" ,[575,576] string[585,606|586,605]="some_project/circle" ,[606,607] string[616,635|617,634]="some_project/star" ,[635,636] ][641,642] ,[642,643] function[648,656] ([656,657] name[657,658] ,[658,659] name[660,667] ,[667,668] name[669,680] ,[680,681] name[682,688] ,[688,689] name[690,699] ,[699,700] name[701,709] ,[709,710] name[711,717] ,[717,718] name[719,723] )[723,724] {[725,726] name[736,743] .[743,744] name[744,747] ([747,748] string[748,759|749,758]="some code" )[759,760] }[765,766] )[767,768] ;[768,769] end=770
```

## parses: tree

```
Program[0,770] sourceType="module"
  body[0]: ExpressionStatement[0,384]
    expression: CallExpression[0,383]
      callee: Identifier[0,7] name="require"
      arguments[0]: ArrayExpression[13,257]
        elements[0]: Literal[23,31] value="jquery" raw="'jquery'"
        elements[1]: Literal[41,64] value="common/global.context" raw="'common/global.context'"
        elements[2]: Literal[74,92] value="common/log.event" raw="'common/log.event'"
        elements[3]: Literal[102,123] value="some_project/square" raw="'some_project/square'"
        elements[4]: Literal[133,157] value="some_project/rectangle" raw="'some_project/rectangle'"
        elements[5]: Literal[167,190] value="some_project/triangle" raw="'some_project/triangle'"
        elements[6]: Literal[200,221] value="some_project/circle" raw="'some_project/circle'"
        elements[7]: Literal[231,250] value="some_project/star" raw="'some_project/star'"
      arguments[1]: FunctionExpression[263,381]
        params[0]: Identifier[272,273] name="$"
        params[1]: Identifier[275,282] name="Context"
        params[2]: Identifier[284,295] name="EventLogger"
        params[3]: Identifier[297,303] name="Square"
        params[4]: Identifier[305,314] name="Rectangle"
        params[5]: Identifier[316,324] name="Triangle"
        params[6]: Identifier[326,332] name="Circle"
        params[7]: Identifier[334,338] name="Star"
        body: BlockStatement[340,381]
          body: ExpressionStatement[351,375]
            expression: CallExpression[351,375]
              callee: MemberExpression[351,362]
                object: Identifier[351,358] name="console"
                property: Identifier[359,362] name="log"
              arguments: Literal[363,374] value="some code" raw="'some code'"
  body[1]: ExpressionStatement[386,769]
    expression: CallExpression[386,768]
      callee: Identifier[386,392] name="define"
      arguments[0]: ArrayExpression[398,642]
        elements[0]: Literal[408,416] value="jquery" raw="'jquery'"
        elements[1]: Literal[426,449] value="common/global.context" raw="'common/global.context'"
        elements[2]: Literal[459,477] value="common/log.event" raw="'common/log.event'"
        elements[3]: Literal[487,508] value="some_project/square" raw="'some_project/square'"
        elements[4]: Literal[518,542] value="some_project/rectangle" raw="'some_project/rectangle'"
        elements[5]: Literal[552,575] value="some_project/triangle" raw="'some_project/triangle'"
        elements[6]: Literal[585,606] value="some_project/circle" raw="'some_project/circle'"
        elements[7]: Literal[616,635] value="some_project/star" raw="'some_project/star'"
      arguments[1]: FunctionExpression[648,766]
        params[0]: Identifier[657,658] name="$"
        params[1]: Identifier[660,667] name="Context"
        params[2]: Identifier[669,680] name="EventLogger"
        params[3]: Identifier[682,688] name="Square"
        params[4]: Identifier[690,699] name="Rectangle"
        params[5]: Identifier[701,709] name="Triangle"
        params[6]: Identifier[711,717] name="Circle"
        params[7]: Identifier[719,723] name="Star"
        body: BlockStatement[725,766]
          body: ExpressionStatement[736,760]
            expression: CallExpression[736,760]
              callee: MemberExpression[736,747]
                object: Identifier[736,743] name="console"
                property: Identifier[744,747] name="log"
              arguments: Literal[748,759] value="some code" raw="'some code'"
```

## prints {"mode":"beautify"}: code

```
require(
  [
    "jquery",
    "common/global.context",
    "common/log.event",
    "some_project/square",
    "some_project/rectangle",
    "some_project/triangle",
    "some_project/circle",
    "some_project/star"
  ],
  function (
    $,
    Context,
    EventLogger,
    Square,
    Rectangle,
    Triangle,
    Circle,
    Star
  ) {
    console.log("some code");
  }
);

define(
  [
    "jquery",
    "common/global.context",
    "common/log.event",
    "some_project/square",
    "some_project/rectangle",
    "some_project/triangle",
    "some_project/circle",
    "some_project/star"
  ],
  function (
    $,
    Context,
    EventLogger,
    Square,
    Rectangle,
    Triangle,
    Circle,
    Star
  ) {
    console.log("some code");
  }
);
```

## prints {"mode":"minify"}: code

```
require(["jquery","common/global.context","common/log.event","some_project/square","some_project/rectangle","some_project/triangle","some_project/circle","some_project/star"],function($,Context,EventLogger,Square,Rectangle,Triangle,Circle,Star){console.log("some code")});define(["jquery","common/global.context","common/log.event","some_project/square","some_project/rectangle","some_project/triangle","some_project/circle","some_project/star"],function($,Context,EventLogger,Square,Rectangle,Triangle,Circle,Star){console.log("some code")});
```

## prints {"mode":"copy"}: code

```
require(
    [
        'jquery',
        'common/global.context',
        'common/log.event',
        'some_project/square',
        'some_project/rectangle',
        'some_project/triangle',
        'some_project/circle',
        'some_project/star',
    ],
    function($, Context, EventLogger, Square, Rectangle, Triangle, Circle, Star) {

        console.log('some code')
    }
);

define(
    [
        'jquery',
        'common/global.context',
        'common/log.event',
        'some_project/square',
        'some_project/rectangle',
        'some_project/triangle',
        'some_project/circle',
        'some_project/star',
    ],
    function($, Context, EventLogger, Square, Rectangle, Triangle, Circle, Star) {

        console.log('some code')
    }
);

```
