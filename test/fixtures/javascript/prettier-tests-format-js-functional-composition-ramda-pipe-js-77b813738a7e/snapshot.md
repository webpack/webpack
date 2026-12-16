## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,9] .[9,10] name[10,14] ([14,15] name[15,19] .[19,20] name[20,23] ,[23,24] name[25,26] .[26,27] name[27,33] ,[33,34] name[35,36] .[36,37] name[37,40] )[40,41] ;[41,42] name[44,45] ([45,46] num[46,47] ,[47,48] num[49,50] )[50,51] ;[51,52] comment[53,66|55,66|53,55]// comment[68,102|70,102|68,70]// comment[103,141|105,141|103,105]// comment[143,191|145,191|143,145]// var[192,195] name[196,208] =[209,210] name[211,212] .[212,213] name[213,218] ([218,219] name[222,231] ,[231,232] name[235,238] ([238,239] string[239,245|240,244]="user" )[245,246] ,[246,247] name[250,253] ([253,254] string[254,263|255,262]="address" )[263,264] ,[264,265] name[268,271] ([271,272] string[272,279|273,278]="state" )[279,280] ,[280,281] name[284,285] .[285,286] name[286,293] ([293,294] name[294,299] .[299,300] name[300,302] ,[302,303] name[304,305] .[305,306] name[306,313] )[313,314] )[315,316] ;[316,317] name[319,331] ([331,332] string[332,369|333,368]="{\"user\":{\"address\":{\"state\":\"ny\"}}}" )[369,370] ;[370,371] comment[372,387|374,387|372,374]// name[388,400] ([400,401] string[401,417|402,416]="[Invalid JSON]" )[417,418] ;[418,419] comment[420,434|422,434|420,422]// comment[436,484|438,484|436,438]// var[485,488] name[489,505] =[506,507] name[508,509] .[509,510] name[510,515] ([515,516] name[516,518] .[518,519] name[519,530] ,[530,531] name[532,534] .[534,535] name[535,547] )[547,548] ;[548,549] end=550
```

## parses: tree

```
Program[0,550] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="var"
    declarations: VariableDeclarator[4,41]
      id: Identifier[4,5] name="f"
      init: CallExpression[8,41]
        callee: MemberExpression[8,14]
          object: Identifier[8,9] name="R"
          property: Identifier[10,14] name="pipe"
        arguments[0]: MemberExpression[15,23]
          object: Identifier[15,19] name="Math"
          property: Identifier[20,23] name="pow"
        arguments[1]: MemberExpression[25,33]
          object: Identifier[25,26] name="R"
          property: Identifier[27,33] name="negate"
        arguments[2]: MemberExpression[35,40]
          object: Identifier[35,36] name="R"
          property: Identifier[37,40] name="inc"
  body[1]: ExpressionStatement[44,52]
    expression: CallExpression[44,51]
      callee: Identifier[44,45] name="f"
      arguments[0]: Literal[46,47] value=3 raw="3"
      arguments[1]: Literal[49,50] value=4 raw="4"
  body[2]: VariableDeclaration[192,317] kind="var"
    declarations: VariableDeclarator[196,316]
      id: Identifier[196,208] name="getStateCode"
      init: CallExpression[211,316]
        callee: MemberExpression[211,218]
          object: Identifier[211,212] name="R"
          property: Identifier[213,218] name="pipeK"
        arguments[0]: Identifier[222,231] name="parseJson"
        arguments[1]: CallExpression[235,246]
          callee: Identifier[235,238] name="get"
          arguments: Literal[239,245] value="user" raw="\"user\""
        arguments[2]: CallExpression[250,264]
          callee: Identifier[250,253] name="get"
          arguments: Literal[254,263] value="address" raw="\"address\""
        arguments[3]: CallExpression[268,280]
          callee: Identifier[268,271] name="get"
          arguments: Literal[272,279] value="state" raw="\"state\""
        arguments[4]: CallExpression[284,314]
          callee: MemberExpression[284,293]
            object: Identifier[284,285] name="R"
            property: Identifier[286,293] name="compose"
          arguments[0]: MemberExpression[294,302]
            object: Identifier[294,299] name="Maybe"
            property: Identifier[300,302] name="of"
          arguments[1]: MemberExpression[304,313]
            object: Identifier[304,305] name="R"
            property: Identifier[306,313] name="toUpper"
  body[3]: ExpressionStatement[319,371]
    expression: CallExpression[319,370]
      callee: Identifier[319,331] name="getStateCode"
      arguments: Literal[332,369] value="{\"user\":{\"address\":{\"state\":\"ny\"}}}" raw="'{\"user\":{\"address\":{\"state\":\"ny\"}}}'"
  body[4]: ExpressionStatement[388,419]
    expression: CallExpression[388,418]
      callee: Identifier[388,400] name="getStateCode"
      arguments: Literal[401,417] value="[Invalid JSON]" raw="\"[Invalid JSON]\""
  body[5]: VariableDeclaration[485,549] kind="var"
    declarations: VariableDeclarator[489,548]
      id: Identifier[489,505] name="followersForUser"
      init: CallExpression[508,548]
        callee: MemberExpression[508,515]
          object: Identifier[508,509] name="R"
          property: Identifier[510,515] name="pipeP"
        arguments[0]: MemberExpression[516,530]
          object: Identifier[516,518] name="db"
          property: Identifier[519,530] name="getUserById"
        arguments[1]: MemberExpression[532,547]
          object: Identifier[532,534] name="db"
          property: Identifier[535,547] name="getFollowers"
```

## prints {"mode":"beautify"}: code

```
var f = R.pipe(Math.pow, R.negate, R.inc);

f(3, 4);
var getStateCode =
  R.pipeK(
    parseJson,
    get("user"),
    get("address"),
    get("state"),
    R.compose(Maybe.of, R.toUpper)
  );

getStateCode('{"user":{"address":{"state":"ny"}}}');
getStateCode("[Invalid JSON]");
var followersForUser = R.pipeP(db.getUserById, db.getFollowers);
```

## prints {"mode":"minify"}: code

```
var f=R.pipe(Math.pow,R.negate,R.inc);f(3,4);var getStateCode=R.pipeK(parseJson,get("user"),get("address"),get("state"),R.compose(Maybe.of,R.toUpper));getStateCode('{"user":{"address":{"state":"ny"}}}');getStateCode("[Invalid JSON]");var followersForUser=R.pipeP(db.getUserById,db.getFollowers);
```

## prints {"mode":"copy"}: code

```
var f = R.pipe(Math.pow, R.negate, R.inc);

f(3, 4); // -(3^4) + 1

//  parseJson :: String -> Maybe *
//  get :: String -> Object -> Maybe *

//  getStateCode :: Maybe String -> Maybe String
var getStateCode = R.pipeK(
  parseJson,
  get("user"),
  get("address"),
  get("state"),
  R.compose(Maybe.of, R.toUpper)
);

getStateCode('{"user":{"address":{"state":"ny"}}}');
//=> Just('NY')
getStateCode("[Invalid JSON]");
//=> Nothing()

//  followersForUser :: String -> Promise [User]
var followersForUser = R.pipeP(db.getUserById, db.getFollowers);

```
