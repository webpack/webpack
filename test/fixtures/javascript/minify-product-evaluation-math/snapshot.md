## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[79,161|81,159|79,81]/* function[162,170] name[171,179] ([179,180] name[180,185] )[185,186] {[187,188] return[190,196] name[197,202] *[203,204] ([205,206] ([206,207] name[207,216] [[216,217] num[217,218] ][218,219] =[220,221] num[222,223] )[223,224] *[225,226] num[227,228] )[228,229] ;[229,230] }[231,232] comment[234,316|236,314|234,236]/* function[317,325] name[326,332] ([332,333] name[333,338] )[338,339] {[340,341] return[343,349] name[350,355] *[356,357] ([358,359] ([359,360] name[360,369] [[369,370] num[370,371] ][371,372] =[373,374] num[375,376] )[376,377] /[378,379] num[380,381] )[381,382] ;[382,383] }[384,385] comment[387,469|389,467|387,389]/* function[470,478] name[479,488] ([488,489] name[489,494] )[494,495] {[496,497] return[499,505] name[506,511] *[512,513] ([514,515] ([515,516] name[516,525] [[525,526] num[526,527] ][527,528] =[529,530] num[531,532] )[532,533] %[534,535] num[536,537] )[537,538] ;[538,539] }[540,541] comment[543,625|545,623|543,545]/* function[626,634] name[635,647] ([647,648] name[648,653] )[653,654] {[655,656] var[658,661] name[662,668] =[669,670] name[671,680] ;[680,681] return[683,689] name[690,695] *[696,697] ([698,699] ([699,700] name[700,706] [[706,707] num[707,708] ][708,709] =[710,711] num[712,713] )[713,714] *[715,716] num[717,718] )[718,719] ;[719,720] }[721,722] comment[724,878|726,876|724,726]/* function[879,887] name[888,899] ([899,900] name[900,905] ,[905,906] name[907,913] )[913,914] {[915,916] return[918,924] name[925,930] *[931,932] ([933,934] name[934,940] ([940,941] name[941,950] )[950,951] *[952,953] num[954,955] )[955,956] ;[956,957] }[958,959] comment[961,1043|963,1041|961,963]/* function[1044,1052] name[1053,1067] ([1067,1068] name[1068,1073] )[1073,1074] {[1075,1076] var[1078,1081] name[1082,1088] =[1089,1090] name[1091,1100] ;[1100,1101] comment[1103,1149|1105,1147|1103,1105]/* function[1151,1159] name[1160,1166] ([1166,1167] )[1167,1168] {[1169,1170] return[1173,1179] ([1180,1181] name[1181,1187] [[1187,1188] num[1188,1189] ][1189,1190] =[1191,1192] num[1193,1194] )[1194,1195] ;[1195,1196] }[1198,1199] return[1201,1207] name[1208,1213] *[1214,1215] ([1216,1217] name[1217,1223] ([1223,1224] )[1224,1225] *[1226,1227] num[1228,1229] )[1229,1230] ;[1230,1231] }[1232,1233] name[1235,1241] .[1241,1242] name[1242,1249] =[1250,1251] {[1252,1253] name[1255,1263] ,[1263,1264] name[1266,1272] ,[1272,1273] name[1275,1284] ,[1284,1285] name[1287,1299] ,[1299,1300] name[1302,1313] ,[1313,1314] name[1316,1330] }[1331,1332] ;[1332,1333] end=1334
```

## parses: tree

```
Program[0,1334] sourceType="module"
  body[0]: FunctionDeclaration[162,232]
    id: Identifier[171,179] name="multiply"
    params: Identifier[180,185] name="value"
    body: BlockStatement[187,232]
      body: ReturnStatement[190,230]
        argument: BinaryExpression[197,229] operator="*"
          left: Identifier[197,202] name="value"
          right: BinaryExpression[206,228] operator="*"
            left: AssignmentExpression[207,223] operator="="
              left: MemberExpression[207,219] computed
                object: Identifier[207,216] name="arguments"
                property: Literal[217,218] value=0 raw="0"
              right: Literal[222,223] value=3 raw="3"
            right: Literal[227,228] value=2 raw="2"
  body[1]: FunctionDeclaration[317,385]
    id: Identifier[326,332] name="divide"
    params: Identifier[333,338] name="value"
    body: BlockStatement[340,385]
      body: ReturnStatement[343,383]
        argument: BinaryExpression[350,382] operator="*"
          left: Identifier[350,355] name="value"
          right: BinaryExpression[359,381] operator="/"
            left: AssignmentExpression[360,376] operator="="
              left: MemberExpression[360,372] computed
                object: Identifier[360,369] name="arguments"
                property: Literal[370,371] value=0 raw="0"
              right: Literal[375,376] value=6 raw="6"
            right: Literal[380,381] value=2 raw="2"
  body[2]: FunctionDeclaration[470,541]
    id: Identifier[479,488] name="remainder"
    params: Identifier[489,494] name="value"
    body: BlockStatement[496,541]
      body: ReturnStatement[499,539]
        argument: BinaryExpression[506,538] operator="*"
          left: Identifier[506,511] name="value"
          right: BinaryExpression[515,537] operator="%"
            left: AssignmentExpression[516,532] operator="="
              left: MemberExpression[516,528] computed
                object: Identifier[516,525] name="arguments"
                property: Literal[526,527] value=0 raw="0"
              right: Literal[531,532] value=5 raw="5"
            right: Literal[536,537] value=3 raw="3"
  body[3]: FunctionDeclaration[626,722]
    id: Identifier[635,647] name="throughAlias"
    params: Identifier[648,653] name="value"
    body: BlockStatement[655,722]
      body[0]: VariableDeclaration[658,681] kind="var"
        declarations: VariableDeclarator[662,680]
          id: Identifier[662,668] name="values"
          init: Identifier[671,680] name="arguments"
      body[1]: ReturnStatement[683,720]
        argument: BinaryExpression[690,719] operator="*"
          left: Identifier[690,695] name="value"
          right: BinaryExpression[699,718] operator="*"
            left: AssignmentExpression[700,713] operator="="
              left: MemberExpression[700,709] computed
                object: Identifier[700,706] name="values"
                property: Literal[707,708] value=0 raw="0"
              right: Literal[712,713] value=3 raw="3"
            right: Literal[717,718] value=2 raw="2"
  body[4]: FunctionDeclaration[879,959]
    id: Identifier[888,899] name="throughCall"
    params[0]: Identifier[900,905] name="value"
    params[1]: Identifier[907,913] name="mutate"
    body: BlockStatement[915,959]
      body: ReturnStatement[918,957]
        argument: BinaryExpression[925,956] operator="*"
          left: Identifier[925,930] name="value"
          right: BinaryExpression[934,955] operator="*"
            left: CallExpression[934,951]
              callee: Identifier[934,940] name="mutate"
              arguments: Identifier[941,950] name="arguments"
            right: Literal[954,955] value=2 raw="2"
  body[5]: FunctionDeclaration[1044,1233]
    id: Identifier[1053,1067] name="throughClosure"
    params: Identifier[1068,1073] name="value"
    body: BlockStatement[1075,1233]
      body[0]: VariableDeclaration[1078,1101] kind="var"
        declarations: VariableDeclarator[1082,1100]
          id: Identifier[1082,1088] name="values"
          init: Identifier[1091,1100] name="arguments"
      body[1]: FunctionDeclaration[1151,1199]
        id: Identifier[1160,1166] name="mutate"
        body: BlockStatement[1169,1199]
          body: ReturnStatement[1173,1196]
            argument: AssignmentExpression[1181,1194] operator="="
              left: MemberExpression[1181,1190] computed
                object: Identifier[1181,1187] name="values"
                property: Literal[1188,1189] value=0 raw="0"
              right: Literal[1193,1194] value=3 raw="3"
      body[2]: ReturnStatement[1201,1231]
        argument: BinaryExpression[1208,1230] operator="*"
          left: Identifier[1208,1213] name="value"
          right: BinaryExpression[1217,1229] operator="*"
            left: CallExpression[1217,1225]
              callee: Identifier[1217,1223] name="mutate"
            right: Literal[1228,1229] value=2 raw="2"
  body[6]: ExpressionStatement[1235,1333]
    expression: AssignmentExpression[1235,1332] operator="="
      left: MemberExpression[1235,1249]
        object: Identifier[1235,1241] name="module"
        property: Identifier[1242,1249] name="exports"
      right: ObjectExpression[1252,1332]
        properties[0]: Property[1255,1263] shorthand kind="init"
          key: Identifier[1255,1263] name="multiply"
          value: Identifier[1255,1263] name="multiply"
        properties[1]: Property[1266,1272] shorthand kind="init"
          key: Identifier[1266,1272] name="divide"
          value: Identifier[1266,1272] name="divide"
        properties[2]: Property[1275,1284] shorthand kind="init"
          key: Identifier[1275,1284] name="remainder"
          value: Identifier[1275,1284] name="remainder"
        properties[3]: Property[1287,1299] shorthand kind="init"
          key: Identifier[1287,1299] name="throughAlias"
          value: Identifier[1287,1299] name="throughAlias"
        properties[4]: Property[1302,1313] shorthand kind="init"
          key: Identifier[1302,1313] name="throughCall"
          value: Identifier[1302,1313] name="throughCall"
        properties[5]: Property[1316,1330] shorthand kind="init"
          key: Identifier[1316,1330] name="throughClosure"
          value: Identifier[1316,1330] name="throughClosure"
```

## prints {"mode":"beautify"}: code

```
function multiply(value) {
  return value * ((arguments[0] = 3) * 2);
}
function divide(value) {
  return value * ((arguments[0] = 6) / 2);
}
function remainder(value) {
  return value * ((arguments[0] = 5) % 3);
}
function throughAlias(value) {
  var values = arguments;
  return value * ((values[0] = 3) * 2);
}
function throughCall(value, mutate) {
  return value * (mutate(arguments) * 2);
}
function throughClosure(value) {
  var values = arguments;
  function mutate() {
    return values[0] = 3;
  }
  return value * (mutate() * 2);
}
module.exports =
  {
    multiply: multiply,
    divide: divide,
    remainder: remainder,
    throughAlias: throughAlias,
    throughCall: throughCall,
    throughClosure: throughClosure
  };
```

## prints {"mode":"minify"}: code

```
function multiply(value){return value*((arguments[0]=3)*2)}function divide(value){return value*((arguments[0]=6)/2)}function remainder(value){return value*((arguments[0]=5)%3)}function throughAlias(value){var values=arguments;return value*((values[0]=3)*2)}function throughCall(value,mutate){return value*(mutate(arguments)*2)}function throughClosure(value){var values=arguments;function mutate(){return values[0]=3}return value*(mutate()*2)}module.exports={multiply:multiply,divide:divide,remainder:remainder,throughAlias:throughAlias,throughCall:throughCall,throughClosure:throughClosure};
```

## prints {"mode":"copy"}: code

```
// Sloppy parameters alias arguments; strict code would hide this regression.

/**
 * @param {number} value the left operand
 * @returns {number} the product
 */
function multiply(value) {
	return value * ((arguments[0] = 3) * 2);
}

/**
 * @param {number} value the left operand
 * @returns {number} the product
 */
function divide(value) {
	return value * ((arguments[0] = 6) / 2);
}

/**
 * @param {number} value the left operand
 * @returns {number} the product
 */
function remainder(value) {
	return value * ((arguments[0] = 5) % 3);
}

/**
 * @param {number} value the left operand
 * @returns {number} the product
 */
function throughAlias(value) {
	var values = arguments;
	return value * ((values[0] = 3) * 2);
}

/**
 * @param {number} value the left operand
 * @param {(values: IArguments) => number} mutate changes the parameter
 * @returns {number} the product
 */
function throughCall(value, mutate) {
	return value * (mutate(arguments) * 2);
}

/**
 * @param {number} value the left operand
 * @returns {number} the product
 */
function throughClosure(value) {
	var values = arguments;
	/** @returns {number} the updated parameter */
	function mutate() {
		return (values[0] = 3);
	}
	return value * (mutate() * 2);
}

module.exports = {
	multiply,
	divide,
	remainder,
	throughAlias,
	throughCall,
	throughClosure
};

```
