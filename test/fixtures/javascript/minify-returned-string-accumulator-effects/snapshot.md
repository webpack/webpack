## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ,[15,16] name[17,39] =[40,41] {[42,43] }[43,44] ,[44,45] name[46,68] ;[68,69] ([70,71] function[71,79] ([80,81] )[81,82] {[83,84] {[89,90] name[99,121] .[121,122] name[122,140] =[141,142] function[143,151] ([152,153] name[153,158] )[158,159] {[160,161] {[174,175] name[192,214] =[215,216] name[217,222] ;[222,223] }[236,237] }[246,247] ;[247,248] comment[249,306|251,306|249,251]// name[316,338] .[338,339] name[339,354] =[355,356] null[357,361] ;[361,362] name[372,394] .[394,395] name[395,411] =[412,413] function[414,422] ([423,424] )[424,425] {[426,427] var[440,443] name[444,449] =[450,451] string[452,454|453,453]="" ;[454,455] comment[456,517|458,517|456,458]// if[531,533] ([534,535] name[535,557] )[557,558] {[559,560] name[577,582] _=[583,585] name[586,608] ;[608,609] }[622,623] comment[624,684|626,684|624,626]// var[698,701] name[702,706] =[707,708] name[709,731] .[731,732] name[732,747] ;[747,748] if[762,764] ([765,766] name[766,770] )[770,771] {[772,773] name[790,795] _=[796,798] name[799,803] ([803,804] )[804,805] ||[806,808] string[809,811|810,810]="" ;[811,812] }[825,826] return[840,846] name[847,852] ;[852,853] }[862,863] ;[863,864] }[869,870] }[871,872] )[872,873] ([873,874] )[874,875] ;[875,876] name[878,900] .[900,901] name[901,919] ([919,920] {[920,921] name[922,930] :[930,931] function[932,940] ([940,941] )[941,942] {[943,944] name[945,951] .[951,952] name[952,956] ([956,957] string[957,965|958,964]="prefix" )[965,966] ;[966,967] return[968,974] string[975,978|976,977]="A" ;[978,979] }[980,981] }[982,983] )[983,984] ;[984,985] name[986,992] .[992,993] name[993,1007] ([1007,1008] name[1008,1030] ,[1030,1031] string[1032,1049|1033,1048]="getCurrentStack" ,[1049,1050] {[1051,1052] name[1053,1065] :[1065,1066] true[1067,1071] ,[1071,1072] name[1073,1076] :[1076,1077] function[1078,1086] ([1086,1087] )[1087,1088] {[1089,1090] name[1091,1097] .[1097,1098] name[1098,1102] ([1102,1103] string[1103,1108|1104,1107]="get" )[1108,1109] ;[1109,1110] return[1111,1117] function[1118,1126] ([1126,1127] )[1127,1128] {[1129,1130] name[1131,1137] .[1137,1138] name[1138,1142] ([1142,1143] string[1143,1149|1144,1148]="call" )[1149,1150] ;[1150,1151] return[1152,1158] {[1159,1160] name[1161,1169] :[1169,1170] function[1171,1179] ([1179,1180] )[1180,1181] {[1182,1183] name[1184,1190] .[1190,1191] name[1191,1195] ([1195,1196] string[1196,1204|1197,1203]="suffix" )[1204,1205] ;[1205,1206] return[1207,1213] string[1214,1217|1215,1216]="B" ;[1217,1218] }[1219,1220] }[1221,1222] ;[1222,1223] }[1224,1225] ;[1225,1226] }[1227,1228] }[1229,1230] )[1230,1231] ;[1231,1232] name[1233,1240] .[1240,1241] name[1241,1244] ([1244,1245] name[1245,1267] .[1267,1268] name[1268,1284] ([1284,1285] )[1285,1286] ,[1286,1287] name[1288,1294] .[1294,1295] name[1295,1299] ([1299,1300] string[1300,1303|1301,1302]="," )[1303,1304] )[1304,1305] ;[1305,1306] name[1307,1313] .[1313,1314] name[1314,1320] =[1321,1322] num[1323,1324] ;[1324,1325] name[1326,1348] .[1348,1349] name[1349,1367] ([1367,1368] null[1368,1372] )[1372,1373] ;[1373,1374] name[1375,1381] .[1381,1382] name[1382,1396] ([1396,1397] name[1397,1419] ,[1419,1420] string[1421,1438|1422,1437]="getCurrentStack" ,[1438,1439] {[1440,1441] name[1442,1447] :[1447,1448] null[1449,1453] }[1454,1455] )[1455,1456] ;[1456,1457] name[1458,1465] .[1465,1466] name[1466,1469] ([1469,1470] name[1470,1492] .[1492,1493] name[1493,1509] ([1509,1510] )[1510,1511] ,[1511,1512] name[1513,1519] .[1519,1520] name[1520,1524] ([1524,1525] string[1525,1528|1526,1527]="," )[1528,1529] )[1529,1530] ;[1530,1531] end=1532
```

## parses: tree

```
Program[0,1532] sourceType="module"
  body[0]: VariableDeclaration[0,69] kind="var"
    declarations[0]: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
    declarations[1]: VariableDeclarator[17,44]
      id: Identifier[17,39] name="ReactDebugCurrentFrame"
      init: ObjectExpression[42,44]
    declarations[2]: VariableDeclarator[46,68]
      id: Identifier[46,68] name="currentExtraStackFrame"
  body[1]: ExpressionStatement[70,876]
    expression: CallExpression[70,875]
      callee: FunctionExpression[71,872]
        body: BlockStatement[83,872]
          body: BlockStatement[89,870]
            body[0]: ExpressionStatement[99,248]
              expression: AssignmentExpression[99,247] operator="="
                left: MemberExpression[99,140]
                  object: Identifier[99,121] name="ReactDebugCurrentFrame"
                  property: Identifier[122,140] name="setExtraStackFrame"
                right: FunctionExpression[143,247]
                  params: Identifier[153,158] name="stack"
                  body: BlockStatement[160,247]
                    body: BlockStatement[174,237]
                      body: ExpressionStatement[192,223]
                        expression: AssignmentExpression[192,222] operator="="
                          left: Identifier[192,214] name="currentExtraStackFrame"
                          right: Identifier[217,222] name="stack"
            body[1]: ExpressionStatement[316,362]
              expression: AssignmentExpression[316,361] operator="="
                left: MemberExpression[316,354]
                  object: Identifier[316,338] name="ReactDebugCurrentFrame"
                  property: Identifier[339,354] name="getCurrentStack"
                right: Literal[357,361] raw="null"
            body[2]: ExpressionStatement[372,864]
              expression: AssignmentExpression[372,863] operator="="
                left: MemberExpression[372,411]
                  object: Identifier[372,394] name="ReactDebugCurrentFrame"
                  property: Identifier[395,411] name="getStackAddendum"
                right: FunctionExpression[414,863]
                  body: BlockStatement[426,863]
                    body[0]: VariableDeclaration[440,455] kind="var"
                      declarations: VariableDeclarator[444,454]
                        id: Identifier[444,449] name="stack"
                        init: Literal[452,454] raw="\"\""
                    body[1]: IfStatement[531,623]
                      test: Identifier[535,557] name="currentExtraStackFrame"
                      consequent: BlockStatement[559,623]
                        body: ExpressionStatement[577,609]
                          expression: AssignmentExpression[577,608] operator="+="
                            left: Identifier[577,582] name="stack"
                            right: Identifier[586,608] name="currentExtraStackFrame"
                    body[2]: VariableDeclaration[698,748] kind="var"
                      declarations: VariableDeclarator[702,747]
                        id: Identifier[702,706] name="impl"
                        init: MemberExpression[709,747]
                          object: Identifier[709,731] name="ReactDebugCurrentFrame"
                          property: Identifier[732,747] name="getCurrentStack"
                    body[3]: IfStatement[762,826]
                      test: Identifier[766,770] name="impl"
                      consequent: BlockStatement[772,826]
                        body: ExpressionStatement[790,812]
                          expression: AssignmentExpression[790,811] operator="+="
                            left: Identifier[790,795] name="stack"
                            right: LogicalExpression[799,811] operator="||"
                              left: CallExpression[799,805]
                                callee: Identifier[799,803] name="impl"
                              right: Literal[809,811] raw="\"\""
                    body[4]: ReturnStatement[840,853]
                      argument: Identifier[847,852] name="stack"
  body[2]: ExpressionStatement[878,985]
    expression: CallExpression[878,984]
      callee: MemberExpression[878,919]
        object: Identifier[878,900] name="ReactDebugCurrentFrame"
        property: Identifier[901,919] name="setExtraStackFrame"
      arguments: ObjectExpression[920,983]
        properties: Property[922,981] kind="init"
          key: Identifier[922,930] name="toString"
          value: FunctionExpression[932,981]
            body: BlockStatement[943,981]
              body[0]: ExpressionStatement[945,967]
                expression: CallExpression[945,966]
                  callee: MemberExpression[945,956]
                    object: Identifier[945,951] name="events"
                    property: Identifier[952,956] name="push"
                  arguments: Literal[957,965] value="prefix" raw="'prefix'"
              body[1]: ReturnStatement[968,979]
                argument: Literal[975,978] value="A" raw="'A'"
  body[3]: ExpressionStatement[986,1232]
    expression: CallExpression[986,1231]
      callee: MemberExpression[986,1007]
        object: Identifier[986,992] name="Object"
        property: Identifier[993,1007] name="defineProperty"
      arguments[0]: Identifier[1008,1030] name="ReactDebugCurrentFrame"
      arguments[1]: Literal[1032,1049] value="getCurrentStack" raw="'getCurrentStack'"
      arguments[2]: ObjectExpression[1051,1230]
        properties[0]: Property[1053,1071] kind="init"
          key: Identifier[1053,1065] name="configurable"
          value: Literal[1067,1071] value=true raw="true"
        properties[1]: Property[1073,1228] kind="init"
          key: Identifier[1073,1076] name="get"
          value: FunctionExpression[1078,1228]
            body: BlockStatement[1089,1228]
              body[0]: ExpressionStatement[1091,1110]
                expression: CallExpression[1091,1109]
                  callee: MemberExpression[1091,1102]
                    object: Identifier[1091,1097] name="events"
                    property: Identifier[1098,1102] name="push"
                  arguments: Literal[1103,1108] value="get" raw="'get'"
              body[1]: ReturnStatement[1111,1226]
                argument: FunctionExpression[1118,1225]
                  body: BlockStatement[1129,1225]
                    body[0]: ExpressionStatement[1131,1151]
                      expression: CallExpression[1131,1150]
                        callee: MemberExpression[1131,1142]
                          object: Identifier[1131,1137] name="events"
                          property: Identifier[1138,1142] name="push"
                        arguments: Literal[1143,1149] value="call" raw="'call'"
                    body[1]: ReturnStatement[1152,1223]
                      argument: ObjectExpression[1159,1222]
                        properties: Property[1161,1220] kind="init"
                          key: Identifier[1161,1169] name="toString"
                          value: FunctionExpression[1171,1220]
                            body: BlockStatement[1182,1220]
                              body[0]: ExpressionStatement[1184,1206]
                                expression: CallExpression[1184,1205]
                                  callee: MemberExpression[1184,1195]
                                    object: Identifier[1184,1190] name="events"
                                    property: Identifier[1191,1195] name="push"
                                  arguments: Literal[1196,1204] value="suffix" raw="'suffix'"
                              body[1]: ReturnStatement[1207,1218]
                                argument: Literal[1214,1217] value="B" raw="'B'"
  body[4]: ExpressionStatement[1233,1306]
    expression: CallExpression[1233,1305]
      callee: MemberExpression[1233,1244]
        object: Identifier[1233,1240] name="console"
        property: Identifier[1241,1244] name="log"
      arguments[0]: CallExpression[1245,1286]
        callee: MemberExpression[1245,1284]
          object: Identifier[1245,1267] name="ReactDebugCurrentFrame"
          property: Identifier[1268,1284] name="getStackAddendum"
      arguments[1]: CallExpression[1288,1304]
        callee: MemberExpression[1288,1299]
          object: Identifier[1288,1294] name="events"
          property: Identifier[1295,1299] name="join"
        arguments: Literal[1300,1303] value="," raw="','"
  body[5]: ExpressionStatement[1307,1325]
    expression: AssignmentExpression[1307,1324] operator="="
      left: MemberExpression[1307,1320]
        object: Identifier[1307,1313] name="events"
        property: Identifier[1314,1320] name="length"
      right: Literal[1323,1324] value=0 raw="0"
  body[6]: ExpressionStatement[1326,1374]
    expression: CallExpression[1326,1373]
      callee: MemberExpression[1326,1367]
        object: Identifier[1326,1348] name="ReactDebugCurrentFrame"
        property: Identifier[1349,1367] name="setExtraStackFrame"
      arguments: Literal[1368,1372] raw="null"
  body[7]: ExpressionStatement[1375,1457]
    expression: CallExpression[1375,1456]
      callee: MemberExpression[1375,1396]
        object: Identifier[1375,1381] name="Object"
        property: Identifier[1382,1396] name="defineProperty"
      arguments[0]: Identifier[1397,1419] name="ReactDebugCurrentFrame"
      arguments[1]: Literal[1421,1438] value="getCurrentStack" raw="'getCurrentStack'"
      arguments[2]: ObjectExpression[1440,1455]
        properties: Property[1442,1453] kind="init"
          key: Identifier[1442,1447] name="value"
          value: Literal[1449,1453] raw="null"
  body[8]: ExpressionStatement[1458,1531]
    expression: CallExpression[1458,1530]
      callee: MemberExpression[1458,1469]
        object: Identifier[1458,1465] name="console"
        property: Identifier[1466,1469] name="log"
      arguments[0]: CallExpression[1470,1511]
        callee: MemberExpression[1470,1509]
          object: Identifier[1470,1492] name="ReactDebugCurrentFrame"
          property: Identifier[1493,1509] name="getStackAddendum"
      arguments[1]: CallExpression[1513,1529]
        callee: MemberExpression[1513,1524]
          object: Identifier[1513,1519] name="events"
          property: Identifier[1520,1524] name="join"
        arguments: Literal[1525,1528] value="," raw="','"
```

## prints {"mode":"beautify"}: code

```
var events = [], ReactDebugCurrentFrame = {}, currentExtraStackFrame;
(
  function () {
    {
      ReactDebugCurrentFrame.setExtraStackFrame = function (stack) {
        {
          currentExtraStackFrame = stack;
        }
      };
      ReactDebugCurrentFrame.getCurrentStack = null;

      ReactDebugCurrentFrame.getStackAddendum = function () {
        var stack = "";
        if (currentExtraStackFrame) {
          stack += currentExtraStackFrame;
        }
        var impl = ReactDebugCurrentFrame.getCurrentStack;

        if (impl) {
          stack += impl() || "";
        }

        return stack;
      };
    }
  }
)();

ReactDebugCurrentFrame.setExtraStackFrame({
  toString: function () {
    events.push("prefix");
    return "A";
  },
});
Object.defineProperty(
  ReactDebugCurrentFrame,
  "getCurrentStack",
  {
    configurable: true,
    get: function () {
      events.push("get");
      return function () {
        events.push("call");
        return {
          toString: function () {
            events.push("suffix");
            return "B";
          },
        };
      };
    },
  }
);
console.log(ReactDebugCurrentFrame.getStackAddendum(), events.join(","));
events.length = 0;
ReactDebugCurrentFrame.setExtraStackFrame(null);
Object.defineProperty(
  ReactDebugCurrentFrame,
  "getCurrentStack",
  { value: null }
);
console.log(ReactDebugCurrentFrame.getStackAddendum(), events.join(","));
```

## prints {"mode":"minify"}: code

```
var events=[],ReactDebugCurrentFrame={},currentExtraStackFrame;(function(){{ReactDebugCurrentFrame.setExtraStackFrame=function(stack){{currentExtraStackFrame=stack}};ReactDebugCurrentFrame.getCurrentStack=null;ReactDebugCurrentFrame.getStackAddendum=function(){var stack="";if(currentExtraStackFrame){stack+=currentExtraStackFrame}var impl=ReactDebugCurrentFrame.getCurrentStack;if(impl){stack+=impl()||""}return stack}}})();ReactDebugCurrentFrame.setExtraStackFrame({toString:function(){events.push("prefix");return"A"}});Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{configurable:true,get:function(){events.push("get");return function(){events.push("call");return{toString:function(){events.push("suffix");return"B"}}}}});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));events.length=0;ReactDebugCurrentFrame.setExtraStackFrame(null);Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{value:null});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));
```

## prints {"compress":true,"mangle":false,"mode":"minify"}: code

```
var events=[],ReactDebugCurrentFrame={},currentExtraStackFrame;ReactDebugCurrentFrame.setExtraStackFrame=function(stack){currentExtraStackFrame=stack};ReactDebugCurrentFrame.getCurrentStack=null;ReactDebugCurrentFrame.getStackAddendum=function(){var stack="";currentExtraStackFrame&&(stack+=currentExtraStackFrame);var impl=ReactDebugCurrentFrame.getCurrentStack;return impl&&(stack+=impl()||""),stack};ReactDebugCurrentFrame.setExtraStackFrame({toString:function(){return events.push("prefix"),"A"}});Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{configurable:!0,get:function(){return events.push("get"),function(){return events.push("call"),{toString:function(){return events.push("suffix"),"B"}}}}});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));events.length=0;ReactDebugCurrentFrame.setExtraStackFrame(null);Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{value:null});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));
```

## prints {"compress":true,"mangle":true,"mode":"minify"}: code

```
var events=[],ReactDebugCurrentFrame={},currentExtraStackFrame;ReactDebugCurrentFrame.setExtraStackFrame=function(e){currentExtraStackFrame=e},ReactDebugCurrentFrame.getCurrentStack=null,ReactDebugCurrentFrame.getStackAddendum=function(){var e="";currentExtraStackFrame&&(e+=currentExtraStackFrame);var t=ReactDebugCurrentFrame.getCurrentStack;return t&&(e+=t()||""),e},ReactDebugCurrentFrame.setExtraStackFrame({toString:function(){return events.push("prefix"),"A"}}),Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{configurable:!0,get:function(){return events.push("get"),function(){return events.push("call"),{toString:function(){return events.push("suffix"),"B"}}}}}),console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(",")),events.length=0,ReactDebugCurrentFrame.setExtraStackFrame(null),Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{value:null}),console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));
```

## prints {"compress":{"conditionals":false},"mangle":false,"mode":"minify"}: code

```
var events=[],ReactDebugCurrentFrame={},currentExtraStackFrame;ReactDebugCurrentFrame.setExtraStackFrame=function(stack){currentExtraStackFrame=stack};ReactDebugCurrentFrame.getCurrentStack=null;ReactDebugCurrentFrame.getStackAddendum=function(){var stack="";currentExtraStackFrame&&(stack+=currentExtraStackFrame);var impl=ReactDebugCurrentFrame.getCurrentStack;return impl&&(stack+=impl()||""),stack};ReactDebugCurrentFrame.setExtraStackFrame({toString:function(){return events.push("prefix"),"A"}});Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{configurable:!0,get:function(){return events.push("get"),function(){return events.push("call"),{toString:function(){return events.push("suffix"),"B"}}}}});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));events.length=0;ReactDebugCurrentFrame.setExtraStackFrame(null);Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{value:null});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));
```

## prints {"compress":{"if_return":false},"mangle":false,"mode":"minify"}: code

```
var events=[],ReactDebugCurrentFrame={},currentExtraStackFrame;ReactDebugCurrentFrame.setExtraStackFrame=function(stack){currentExtraStackFrame=stack};ReactDebugCurrentFrame.getCurrentStack=null;ReactDebugCurrentFrame.getStackAddendum=function(){var stack="";currentExtraStackFrame&&(stack+=currentExtraStackFrame);var impl=ReactDebugCurrentFrame.getCurrentStack;return impl&&(stack+=impl()||""),stack};ReactDebugCurrentFrame.setExtraStackFrame({toString:function(){return events.push("prefix"),"A"}});Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{configurable:!0,get:function(){return events.push("get"),function(){return events.push("call"),{toString:function(){return events.push("suffix"),"B"}}}}});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));events.length=0;ReactDebugCurrentFrame.setExtraStackFrame(null);Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{value:null});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));
```

## prints {"compress":{"sequences":false},"mangle":false,"mode":"minify"}: code

```
var events=[],ReactDebugCurrentFrame={},currentExtraStackFrame;ReactDebugCurrentFrame.setExtraStackFrame=function(stack){currentExtraStackFrame=stack},ReactDebugCurrentFrame.getCurrentStack=null,ReactDebugCurrentFrame.getStackAddendum=function(){var stack="";currentExtraStackFrame&&(stack+=currentExtraStackFrame);var impl=ReactDebugCurrentFrame.getCurrentStack;impl&&(stack+=impl()||"");return stack};ReactDebugCurrentFrame.setExtraStackFrame({toString:function(){events.push("prefix");return"A"}});Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{configurable:!0,get:function(){events.push("get");return function(){events.push("call");return{toString:function(){events.push("suffix");return"B"}}}}});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));events.length=0;ReactDebugCurrentFrame.setExtraStackFrame(null);Object.defineProperty(ReactDebugCurrentFrame,"getCurrentStack",{value:null});console.log(ReactDebugCurrentFrame.getStackAddendum(),events.join(","));
```

## prints {"mode":"copy"}: code

```
var events = [], ReactDebugCurrentFrame = {}, currentExtraStackFrame;
(function () {
    {
        ReactDebugCurrentFrame.setExtraStackFrame = function (stack) {
            {
                currentExtraStackFrame = stack;
            }
        }; // Stack implementation injected by the current renderer.

        ReactDebugCurrentFrame.getCurrentStack = null;

        ReactDebugCurrentFrame.getStackAddendum = function () {
            var stack = ""; // Add an extra top frame while an element is being validated

            if (currentExtraStackFrame) {
                stack += currentExtraStackFrame;
            } // Delegate to the injected renderer-specific implementation

            var impl = ReactDebugCurrentFrame.getCurrentStack;

            if (impl) {
                stack += impl() || "";
            }

            return stack;
        };
    }
})();

ReactDebugCurrentFrame.setExtraStackFrame({ toString: function() { events.push('prefix'); return 'A'; } });
Object.defineProperty(ReactDebugCurrentFrame, 'getCurrentStack', { configurable: true, get: function() { events.push('get'); return function() { events.push('call'); return { toString: function() { events.push('suffix'); return 'B'; } }; }; } });
console.log(ReactDebugCurrentFrame.getStackAddendum(), events.join(','));
events.length = 0; ReactDebugCurrentFrame.setExtraStackFrame(null);
Object.defineProperty(ReactDebugCurrentFrame, 'getCurrentStack', { value: null });
console.log(ReactDebugCurrentFrame.getStackAddendum(), events.join(','));

```
