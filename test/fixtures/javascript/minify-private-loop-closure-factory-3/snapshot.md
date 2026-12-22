## tokenizes: tokens

```
([9,10] function[10,18] ([19,20] )[20,21] {[22,23] var[36,39] name[40,47] =[48,49] [[50,51] {[68,69] name[70,74] :[74,75] num[76,77] ,[77,78] name[79,85] :[85,86] null[87,91] ,[91,92] name[93,102] :[102,103] string[104,114|105,113]="ngSubmit" ,[114,115] name[116,124] :[124,125] null[126,130] }[131,132] ,[132,133] {[150,151] name[152,156] :[156,157] num[158,159] ,[159,160] name[161,167] :[167,168] null[169,173] ,[173,174] name[175,184] :[184,185] string[186,194|187,193]="submit" ,[194,195] name[196,204] :[204,205] null[206,210] }[211,212] ,[212,213] {[230,231] name[232,236] :[236,237] num[238,239] ,[239,240] name[241,247] :[247,248] null[249,253] ,[253,254] name[255,264] :[264,265] string[266,273|267,272]="reset" ,[273,274] name[275,283] :[283,284] null[285,289] }[290,291] ,[291,292] ][305,306] ;[306,307] function[320,328] name[329,351] ([351,352] name[352,359] )[359,360] {[361,362] var[379,382] name[383,391] =[392,393] [[394,395] ][395,396] ;[396,397] for[414,417] ([418,419] var[419,422] name[423,424] =[425,426] num[427,428] ;[428,429] name[430,431] </>/<=/>=[432,433] name[434,441] .[441,442] name[442,448] ;[448,449] name[450,451] ++/--[451,453] )[453,454] {[455,456] var[477,480] name[481,487] =[488,489] name[490,497] [[497,498] name[498,499] ][499,500] ;[500,501] var[522,525] name[526,544] =[545,546] name[547,572] ([572,573] name[573,579] .[579,580] name[580,589] )[589,590] ;[590,591] name[612,620] .[620,621] name[621,625] ([625,626] name[626,644] )[644,645] }[662,663] var[680,683] name[684,690] ,[690,691] name[692,696] ;[696,697] return[714,720] name[721,729] ;[729,730] }[743,744] function[757,765] name[766,791] ([791,792] name[792,801] )[801,802] {[803,804] return[821,827] function[828,836] ([837,838] )[838,839] {[840,841] return[862,868] name[869,876] .[876,877] name[877,880] ([880,881] name[881,890] )[890,891] ;[891,892] }[909,910] ;[910,911] }[924,925] name[938,960] ([960,961] name[961,968] )[968,969] .[969,970] name[970,977] ([977,978] function[978,986] ([987,988] name[988,995] )[995,996] {[997,998] return[1015,1021] name[1022,1029] ([1029,1030] )[1030,1031] }[1044,1045] )[1045,1046] ;[1046,1047] }[1056,1057] )[1057,1058] ([1058,1059] )[1059,1060] ;[1060,1061] end=1066
```

## parses: tree

```
Program[0,1066] sourceType="module"
  body: ExpressionStatement[9,1061]
    expression: CallExpression[9,1060]
      callee: FunctionExpression[10,1057]
        body: BlockStatement[22,1057]
          body[0]: VariableDeclaration[36,307] kind="var"
            declarations: VariableDeclarator[40,306]
              id: Identifier[40,47] name="outputs"
              init: ArrayExpression[50,306]
                elements[0]: ObjectExpression[68,132]
                  properties[0]: Property[70,77] kind="init"
                    key: Identifier[70,74] name="type"
                    value: Literal[76,77] value=0 raw="0"
                  properties[1]: Property[79,91] kind="init"
                    key: Identifier[79,85] name="target"
                    value: Literal[87,91] raw="null"
                  properties[2]: Property[93,114] kind="init"
                    key: Identifier[93,102] name="eventName"
                    value: Literal[104,114] value="ngSubmit" raw="\"ngSubmit\""
                  properties[3]: Property[116,130] kind="init"
                    key: Identifier[116,124] name="propName"
                    value: Literal[126,130] raw="null"
                elements[1]: ObjectExpression[150,212]
                  properties[0]: Property[152,159] kind="init"
                    key: Identifier[152,156] name="type"
                    value: Literal[158,159] value=0 raw="0"
                  properties[1]: Property[161,173] kind="init"
                    key: Identifier[161,167] name="target"
                    value: Literal[169,173] raw="null"
                  properties[2]: Property[175,194] kind="init"
                    key: Identifier[175,184] name="eventName"
                    value: Literal[186,194] value="submit" raw="\"submit\""
                  properties[3]: Property[196,210] kind="init"
                    key: Identifier[196,204] name="propName"
                    value: Literal[206,210] raw="null"
                elements[2]: ObjectExpression[230,291]
                  properties[0]: Property[232,239] kind="init"
                    key: Identifier[232,236] name="type"
                    value: Literal[238,239] value=0 raw="0"
                  properties[1]: Property[241,253] kind="init"
                    key: Identifier[241,247] name="target"
                    value: Literal[249,253] raw="null"
                  properties[2]: Property[255,273] kind="init"
                    key: Identifier[255,264] name="eventName"
                    value: Literal[266,273] value="reset" raw="\"reset\""
                  properties[3]: Property[275,289] kind="init"
                    key: Identifier[275,283] name="propName"
                    value: Literal[285,289] raw="null"
          body[1]: FunctionDeclaration[320,744]
            id: Identifier[329,351] name="listenToElementOutputs"
            params: Identifier[352,359] name="outputs"
            body: BlockStatement[361,744]
              body[0]: VariableDeclaration[379,397] kind="var"
                declarations: VariableDeclarator[383,396]
                  id: Identifier[383,391] name="handlers"
                  init: ArrayExpression[394,396]
              body[1]: ForStatement[414,663]
                init: VariableDeclaration[419,428] kind="var"
                  declarations: VariableDeclarator[423,428]
                    id: Identifier[423,424] name="i"
                    init: Literal[427,428] value=0 raw="0"
                test: BinaryExpression[430,448] operator="<"
                  left: Identifier[430,431] name="i"
                  right: MemberExpression[434,448]
                    object: Identifier[434,441] name="outputs"
                    property: Identifier[442,448] name="length"
                update: UpdateExpression[450,453] operator="++"
                  argument: Identifier[450,451] name="i"
                body: BlockStatement[455,663]
                  body[0]: VariableDeclaration[477,501] kind="var"
                    declarations: VariableDeclarator[481,500]
                      id: Identifier[481,487] name="output"
                      init: MemberExpression[490,500] computed
                        object: Identifier[490,497] name="outputs"
                        property: Identifier[498,499] name="i"
                  body[1]: VariableDeclaration[522,591] kind="var"
                    declarations: VariableDeclarator[526,590]
                      id: Identifier[526,544] name="handleEventClosure"
                      init: CallExpression[547,590]
                        callee: Identifier[547,572] name="renderEventHandlerClosure"
                        arguments: MemberExpression[573,589]
                          object: Identifier[573,579] name="output"
                          property: Identifier[580,589] name="eventName"
                  body[2]: ExpressionStatement[612,645]
                    expression: CallExpression[612,645]
                      callee: MemberExpression[612,625]
                        object: Identifier[612,620] name="handlers"
                        property: Identifier[621,625] name="push"
                      arguments: Identifier[626,644] name="handleEventClosure"
              body[2]: VariableDeclaration[680,697] kind="var"
                declarations[0]: VariableDeclarator[684,690]
                  id: Identifier[684,690] name="target"
                declarations[1]: VariableDeclarator[692,696]
                  id: Identifier[692,696] name="name"
              body[3]: ReturnStatement[714,730]
                argument: Identifier[721,729] name="handlers"
          body[2]: FunctionDeclaration[757,925]
            id: Identifier[766,791] name="renderEventHandlerClosure"
            params: Identifier[792,801] name="eventName"
            body: BlockStatement[803,925]
              body: ReturnStatement[821,911]
                argument: FunctionExpression[828,910]
                  body: BlockStatement[840,910]
                    body: ReturnStatement[862,892]
                      argument: CallExpression[869,891]
                        callee: MemberExpression[869,880]
                          object: Identifier[869,876] name="console"
                          property: Identifier[877,880] name="log"
                        arguments: Identifier[881,890] name="eventName"
          body[3]: ExpressionStatement[938,1047]
            expression: CallExpression[938,1046]
              callee: MemberExpression[938,977]
                object: CallExpression[938,969]
                  callee: Identifier[938,960] name="listenToElementOutputs"
                  arguments: Identifier[961,968] name="outputs"
                property: Identifier[970,977] name="forEach"
              arguments: FunctionExpression[978,1045]
                params: Identifier[988,995] name="handler"
                body: BlockStatement[997,1045]
                  body: ReturnStatement[1015,1031]
                    argument: CallExpression[1022,1031]
                      callee: Identifier[1022,1029] name="handler"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var outputs = [
      { type: 0, target: null, eventName: "ngSubmit", propName: null },
      { type: 0, target: null, eventName: "submit", propName: null },
      { type: 0, target: null, eventName: "reset", propName: null }
    ];
    function listenToElementOutputs(outputs) {
      var handlers = [];
      for (var i = 0; i < outputs.length; i++) {
        var output = outputs[i];
        var handleEventClosure = renderEventHandlerClosure(output.eventName);
        handlers.push(handleEventClosure);
      }
      var target, name;
      return handlers;
    }
    function renderEventHandlerClosure(eventName) {
      return function () {
        return console.log(eventName);
      };
    }
    listenToElementOutputs(outputs).forEach(function (handler) {
      return handler();
    });
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var outputs=[{type:0,target:null,eventName:"ngSubmit",propName:null},{type:0,target:null,eventName:"submit",propName:null},{type:0,target:null,eventName:"reset",propName:null}];function listenToElementOutputs(outputs){var handlers=[];for(var i=0;i<outputs.length;i++){var output=outputs[i];var handleEventClosure=renderEventHandlerClosure(output.eventName);handlers.push(handleEventClosure)}var target,name;return handlers}function renderEventHandlerClosure(eventName){return function(){return console.log(eventName)}}listenToElementOutputs(outputs).forEach(function(handler){return handler()})})();
```

## prints {"compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
!function(outputs){for(var handlers=[],i=0;i<outputs.length;i++){var handleEventClosure=function(eventName){return function(){return console.log(eventName)}}(outputs[i].eventName);handlers.push(handleEventClosure)}return handlers}([{type:0,target:null,eventName:"ngSubmit",propName:null},{type:0,target:null,eventName:"submit",propName:null},{type:0,target:null,eventName:"reset",propName:null}]).forEach(function(handler){return handler()});
```

## prints {"mode":"copy"}: code

```

        (function () {
            var outputs = [
                { type: 0, target: null, eventName: "ngSubmit", propName: null },
                { type: 0, target: null, eventName: "submit", propName: null },
                { type: 0, target: null, eventName: "reset", propName: null },
            ];
            function listenToElementOutputs(outputs) {
                var handlers = [];
                for (var i = 0; i < outputs.length; i++) {
                    var output = outputs[i];
                    var handleEventClosure = renderEventHandlerClosure(output.eventName);
                    handlers.push(handleEventClosure)
                }
                var target, name;
                return handlers;
            }
            function renderEventHandlerClosure(eventName) {
                return function () {
                    return console.log(eventName);
                };
            }
            listenToElementOutputs(outputs).forEach(function (handler) {
                return handler()
            });
        })();
    
```
