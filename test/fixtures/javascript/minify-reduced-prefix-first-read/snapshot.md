## tokenizes: tokens

```
function[0,8] name[9,45] ([45,46] name[46,50] ,[50,51] name[52,58] ,[58,59] name[60,67] )[67,68] {[69,70] function[75,83] name[84,99] ([99,100] name[100,109] )[109,110] {[111,112] var[121,124] name[125,134] =[135,136] name[137,146] .[146,147] name[147,156] ;[156,157] return[166,172] !/~[173,174] !/~[174,175] ([175,176] name[176,185] &&[186,188] name[189,198] .[198,199] name[199,215] )[215,216] ;[216,217] }[222,223] if[229,231] ([232,233] name[233,237] ==/!=/===/!==[238,240] null[241,245] )[245,246] {[247,248] return[257,263] string[264,266|265,265]="" ;[266,267] }[272,273] if[279,281] ([282,283] typeof[283,289] name[290,294] ==/!=/===/!==[295,298] string[299,309|300,308]="function" )[309,310] {[311,312] {[321,322] return[335,341] name[342,370] ([370,371] name[371,375] ,[375,376] name[377,392] ([392,393] name[393,397] )[397,398] )[398,399] ;[399,400] }[409,410] }[415,416] if[422,424] ([425,426] typeof[426,432] name[433,437] ==/!=/===/!==[438,441] string[442,450|443,449]="string" )[450,451] {[452,453] return[462,468] name[469,498] ([498,499] name[499,503] )[503,504] ;[504,505] }[510,511] switch[517,523] ([524,525] name[525,529] )[529,530] {[531,532] case[541,545] name[546,553] .[553,554] name[554,562] :[562,563] return[576,582] name[583,612] ([612,613] string[613,623|614,622]="Suspense" )[623,624] ;[624,625] case[635,639] name[640,664] :[664,665] return[678,684] name[685,714] ([714,715] string[715,729|716,728]="SuspenseList" )[729,730] ;[730,731] }[736,737] if[743,745] ([746,747] typeof[747,753] name[754,758] ==/!=/===/!==[759,762] string[763,771|764,770]="object" )[771,772] {[773,774] switch[783,789] ([790,791] name[791,795] .[795,796] name[796,804] )[804,805] {[806,807] case[820,824] name[825,847] :[847,848] return[865,871] name[872,902] ([902,903] name[903,907] .[907,908] name[908,914] )[914,915] ;[915,916] case[930,934] name[935,950] :[950,951] comment[968,1036|970,1036|968,970]// return[1053,1059] name[1060,1096] ([1096,1097] name[1118,1122] .[1122,1123] name[1123,1127] ,[1127,1128] name[1149,1155] ,[1155,1156] name[1177,1184] )[1201,1202] ;[1202,1203] case[1217,1221] name[1222,1238] :[1238,1239] return[1256,1262] name[1263,1293] ([1293,1294] name[1294,1298] .[1298,1299] name[1299,1306] )[1306,1307] ;[1307,1308] case[1322,1326] name[1327,1342] :[1342,1343] {[1344,1345] var[1362,1365] name[1366,1379] =[1380,1381] name[1382,1386] ;[1386,1387] var[1404,1407] name[1408,1415] =[1416,1417] name[1418,1431] .[1431,1432] name[1432,1440] ;[1440,1441] var[1458,1461] name[1462,1466] =[1467,1468] name[1469,1482] .[1482,1483] name[1483,1488] ;[1488,1489] try[1507,1510] {[1511,1512] comment[1533,1601|1535,1601|1533,1535]// return[1622,1628] name[1629,1665] ([1665,1666] name[1691,1695] ([1695,1696] name[1696,1703] )[1703,1704] ,[1704,1705] name[1730,1736] ,[1736,1737] name[1762,1769] )[1790,1791] ;[1791,1792] }[1809,1810] catch[1811,1816] ([1817,1818] name[1818,1819] )[1819,1820] {[1821,1822] }[1822,1823] }[1836,1837] }[1846,1847] }[1852,1853] return[1859,1865] string[1866,1868|1867,1867]="" ;[1868,1869] }[1870,1871] end=1872
```

## parses: tree

```
Program[0,1872] sourceType="module"
  body: FunctionDeclaration[0,1871]
    id: Identifier[9,45] name="describeUnknownElementTypeFrameInDEV"
    params[0]: Identifier[46,50] name="type"
    params[1]: Identifier[52,58] name="source"
    params[2]: Identifier[60,67] name="ownerFn"
    body: BlockStatement[69,1871]
      body[0]: FunctionDeclaration[75,223]
        id: Identifier[84,99] name="shouldConstruct"
        params: Identifier[100,109] name="Component"
        body: BlockStatement[111,223]
          body[0]: VariableDeclaration[121,157] kind="var"
            declarations: VariableDeclarator[125,156]
              id: Identifier[125,134] name="prototype"
              init: MemberExpression[137,156]
                object: Identifier[137,146] name="Component"
                property: Identifier[147,156] name="prototype"
          body[1]: ReturnStatement[166,217]
            argument: UnaryExpression[173,216] prefix operator="!"
              argument: UnaryExpression[174,216] prefix operator="!"
                argument: LogicalExpression[176,215] operator="&&"
                  left: Identifier[176,185] name="prototype"
                  right: MemberExpression[189,215]
                    object: Identifier[189,198] name="prototype"
                    property: Identifier[199,215] name="isReactComponent"
      body[1]: IfStatement[229,273]
        test: BinaryExpression[233,245] operator="=="
          left: Identifier[233,237] name="type"
          right: Literal[241,245] raw="null"
        consequent: BlockStatement[247,273]
          body: ReturnStatement[257,267]
            argument: Literal[264,266] raw="\"\""
      body[2]: IfStatement[279,416]
        test: BinaryExpression[283,309] operator="==="
          left: UnaryExpression[283,294] prefix operator="typeof"
            argument: Identifier[290,294] name="type"
          right: Literal[299,309] value="function" raw="\"function\""
        consequent: BlockStatement[311,416]
          body: BlockStatement[321,410]
            body: ReturnStatement[335,400]
              argument: CallExpression[342,399]
                callee: Identifier[342,370] name="describeNativeComponentFrame"
                arguments[0]: Identifier[371,375] name="type"
                arguments[1]: CallExpression[377,398]
                  callee: Identifier[377,392] name="shouldConstruct"
                  arguments: Identifier[393,397] name="type"
      body[3]: IfStatement[422,511]
        test: BinaryExpression[426,450] operator="==="
          left: UnaryExpression[426,437] prefix operator="typeof"
            argument: Identifier[433,437] name="type"
          right: Literal[442,450] value="string" raw="\"string\""
        consequent: BlockStatement[452,511]
          body: ReturnStatement[462,505]
            argument: CallExpression[469,504]
              callee: Identifier[469,498] name="describeBuiltInComponentFrame"
              arguments: Identifier[499,503] name="type"
      body[4]: SwitchStatement[517,737]
        discriminant: Identifier[525,529] name="type"
        cases[0]: SwitchCase[541,625]
          test: MemberExpression[546,562]
            object: Identifier[546,553] name="exports"
            property: Identifier[554,562] name="Suspense"
          consequent: ReturnStatement[576,625]
            argument: CallExpression[583,624]
              callee: Identifier[583,612] name="describeBuiltInComponentFrame"
              arguments: Literal[613,623] value="Suspense" raw="\"Suspense\""
        cases[1]: SwitchCase[635,731]
          test: Identifier[640,664] name="REACT_SUSPENSE_LIST_TYPE"
          consequent: ReturnStatement[678,731]
            argument: CallExpression[685,730]
              callee: Identifier[685,714] name="describeBuiltInComponentFrame"
              arguments: Literal[715,729] value="SuspenseList" raw="\"SuspenseList\""
      body[5]: IfStatement[743,1853]
        test: BinaryExpression[747,771] operator="==="
          left: UnaryExpression[747,758] prefix operator="typeof"
            argument: Identifier[754,758] name="type"
          right: Literal[763,771] value="object" raw="\"object\""
        consequent: BlockStatement[773,1853]
          body: SwitchStatement[783,1847]
            discriminant: MemberExpression[791,804]
              object: Identifier[791,795] name="type"
              property: Identifier[796,804] name="$$typeof"
            cases[0]: SwitchCase[820,916]
              test: Identifier[825,847] name="REACT_FORWARD_REF_TYPE"
              consequent: ReturnStatement[865,916]
                argument: CallExpression[872,915]
                  callee: Identifier[872,902] name="describeFunctionComponentFrame"
                  arguments: MemberExpression[903,914]
                    object: Identifier[903,907] name="type"
                    property: Identifier[908,914] name="render"
            cases[1]: SwitchCase[930,1203]
              test: Identifier[935,950] name="REACT_MEMO_TYPE"
              consequent: ReturnStatement[1053,1203]
                argument: CallExpression[1060,1202]
                  callee: Identifier[1060,1096] name="describeUnknownElementTypeFrameInDEV"
                  arguments[0]: MemberExpression[1118,1127]
                    object: Identifier[1118,1122] name="type"
                    property: Identifier[1123,1127] name="type"
                  arguments[1]: Identifier[1149,1155] name="source"
                  arguments[2]: Identifier[1177,1184] name="ownerFn"
            cases[2]: SwitchCase[1217,1308]
              test: Identifier[1222,1238] name="REACT_BLOCK_TYPE"
              consequent: ReturnStatement[1256,1308]
                argument: CallExpression[1263,1307]
                  callee: Identifier[1263,1293] name="describeFunctionComponentFrame"
                  arguments: MemberExpression[1294,1306]
                    object: Identifier[1294,1298] name="type"
                    property: Identifier[1299,1306] name="_render"
            cases[3]: SwitchCase[1322,1837]
              test: Identifier[1327,1342] name="REACT_LAZY_TYPE"
              consequent: BlockStatement[1344,1837]
                body[0]: VariableDeclaration[1362,1387] kind="var"
                  declarations: VariableDeclarator[1366,1386]
                    id: Identifier[1366,1379] name="lazyComponent"
                    init: Identifier[1382,1386] name="type"
                body[1]: VariableDeclaration[1404,1441] kind="var"
                  declarations: VariableDeclarator[1408,1440]
                    id: Identifier[1408,1415] name="payload"
                    init: MemberExpression[1418,1440]
                      object: Identifier[1418,1431] name="lazyComponent"
                      property: Identifier[1432,1440] name="_payload"
                body[2]: VariableDeclaration[1458,1489] kind="var"
                  declarations: VariableDeclarator[1462,1488]
                    id: Identifier[1462,1466] name="init"
                    init: MemberExpression[1469,1488]
                      object: Identifier[1469,1482] name="lazyComponent"
                      property: Identifier[1483,1488] name="_init"
                body[3]: TryStatement[1507,1823]
                  block: BlockStatement[1511,1810]
                    body: ReturnStatement[1622,1792]
                      argument: CallExpression[1629,1791]
                        callee: Identifier[1629,1665] name="describeUnknownElementTypeFrameInDEV"
                        arguments[0]: CallExpression[1691,1704]
                          callee: Identifier[1691,1695] name="init"
                          arguments: Identifier[1696,1703] name="payload"
                        arguments[1]: Identifier[1730,1736] name="source"
                        arguments[2]: Identifier[1762,1769] name="ownerFn"
                  handler: CatchClause[1811,1823]
                    param: Identifier[1818,1819] name="x"
                    body: BlockStatement[1821,1823]
      body[6]: ReturnStatement[1859,1869]
        argument: Literal[1866,1868] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
  function shouldConstruct(Component) {
    var prototype = Component.prototype;
    return !!(prototype && prototype.isReactComponent);
  }

  if (type == null) {
    return "";
  }

  if (typeof type === "function") {
    {
      return describeNativeComponentFrame(type, shouldConstruct(type));
    }
  }

  if (typeof type === "string") {
    return describeBuiltInComponentFrame(type);
  }

  switch (type) {
    case exports.Suspense:
      return describeBuiltInComponentFrame("Suspense");
    case REACT_SUSPENSE_LIST_TYPE:
      return describeBuiltInComponentFrame("SuspenseList");
  }

  if (typeof type === "object") {
    switch (type.$$typeof) {
      case REACT_FORWARD_REF_TYPE:
        return describeFunctionComponentFrame(type.render);
      case REACT_MEMO_TYPE:
        return describeUnknownElementTypeFrameInDEV(type.type, source, ownerFn);
      case REACT_BLOCK_TYPE:
        return describeFunctionComponentFrame(type._render);
      case REACT_LAZY_TYPE: {
        var lazyComponent = type;
        var payload = lazyComponent._payload;
        var init = lazyComponent._init;

        try {
          return describeUnknownElementTypeFrameInDEV(
            init(payload),
            source,
            ownerFn
          );
        } catch (x) {}
      }
    }
  }

  return "";
}
```

## prints {"mode":"minify"}: code

```
function describeUnknownElementTypeFrameInDEV(type,source,ownerFn){function shouldConstruct(Component){var prototype=Component.prototype;return!!(prototype&&prototype.isReactComponent)}if(type==null){return""}if(typeof type==="function"){{return describeNativeComponentFrame(type,shouldConstruct(type))}}if(typeof type==="string"){return describeBuiltInComponentFrame(type)}switch(type){case exports.Suspense:return describeBuiltInComponentFrame("Suspense");case REACT_SUSPENSE_LIST_TYPE:return describeBuiltInComponentFrame("SuspenseList")}if(typeof type==="object"){switch(type.$$typeof){case REACT_FORWARD_REF_TYPE:return describeFunctionComponentFrame(type.render);case REACT_MEMO_TYPE:return describeUnknownElementTypeFrameInDEV(type.type,source,ownerFn);case REACT_BLOCK_TYPE:return describeFunctionComponentFrame(type._render);case REACT_LAZY_TYPE:{var lazyComponent=type;var payload=lazyComponent._payload;var init=lazyComponent._init;try{return describeUnknownElementTypeFrameInDEV(init(payload),source,ownerFn)}catch(x){}}}}return""}
```

## prints {"compress":{"defaults":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
function describeUnknownElementTypeFrameInDEV(type,source,ownerFn){var prototype;if(type==null)return"";if("function"==typeof type)return describeNativeComponentFrame(type,!!((prototype=type.prototype)&&prototype.isReactComponent));if("string"==typeof type)return describeBuiltInComponentFrame(type);switch(type){case exports.Suspense:return describeBuiltInComponentFrame("Suspense");case REACT_SUSPENSE_LIST_TYPE:return describeBuiltInComponentFrame("SuspenseList")}if("object"==typeof type)switch(type.$$typeof){case REACT_FORWARD_REF_TYPE:return describeFunctionComponentFrame(type.render);case REACT_MEMO_TYPE:return describeUnknownElementTypeFrameInDEV(type.type,source,ownerFn);case REACT_BLOCK_TYPE:return describeFunctionComponentFrame(type._render);case REACT_LAZY_TYPE:var payload=type._payload,init=type._init;try{return describeUnknownElementTypeFrameInDEV(init(payload),source,ownerFn)}catch(x){}}return""}
```

## prints {"mode":"copy"}: code

```
function describeUnknownElementTypeFrameInDEV(type, source, ownerFn) {
    function shouldConstruct(Component) {
        var prototype = Component.prototype;
        return !!(prototype && prototype.isReactComponent);
    }

    if (type == null) {
        return "";
    }

    if (typeof type === "function") {
        {
            return describeNativeComponentFrame(type, shouldConstruct(type));
        }
    }

    if (typeof type === "string") {
        return describeBuiltInComponentFrame(type);
    }

    switch (type) {
        case exports.Suspense:
            return describeBuiltInComponentFrame("Suspense");

        case REACT_SUSPENSE_LIST_TYPE:
            return describeBuiltInComponentFrame("SuspenseList");
    }

    if (typeof type === "object") {
        switch (type.$$typeof) {
            case REACT_FORWARD_REF_TYPE:
                return describeFunctionComponentFrame(type.render);

            case REACT_MEMO_TYPE:
                // Memo may contain any component type so we recursively resolve it.
                return describeUnknownElementTypeFrameInDEV(
                    type.type,
                    source,
                    ownerFn
                );

            case REACT_BLOCK_TYPE:
                return describeFunctionComponentFrame(type._render);

            case REACT_LAZY_TYPE: {
                var lazyComponent = type;
                var payload = lazyComponent._payload;
                var init = lazyComponent._init;

                try {
                    // Lazy may contain any component type so we recursively resolve it.
                    return describeUnknownElementTypeFrameInDEV(
                        init(payload),
                        source,
                        ownerFn
                    );
                } catch (x) {}
            }
        }
    }

    return "";
}

```
