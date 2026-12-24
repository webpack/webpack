## tokenizes: tokens

```
function[0,8] name[9,19] ([19,20] name[20,25] ,[25,26] name[27,32] )[32,33] {[34,35] if[37,39] ([40,41] name[41,46] .[46,47] name[47,51] </>/<=/>=[52,53] num[54,55] )[55,56] {[57,58] var[61,64] name[65,71] =[72,73] name[74,83] ([83,84] name[84,89] )[89,90] ;[90,91] name[94,99] ([99,100] string[104,173|105,172]="Using UNSAFE_componentWillMount in strict mode is not recommended. " +/-[174,175] string[180,224|181,223]="Please update the following components: %s" ,[224,225] name[229,235] )[238,239] ;[239,240] }[242,243] }[244,245] function[246,254] name[255,269] ([269,270] name[270,275] ,[275,276] name[277,282] )[282,283] {[284,285] var[287,290] name[291,297] =[298,299] name[300,309] ([309,310] name[310,315] )[315,316] ;[316,317] name[319,324] ([324,325] num[325,327]=1n +/-[328,329] num[330,332]=2n ,[332,333] name[334,340] )[340,341] ;[341,342] }[343,344] function[345,353] name[354,368] ([368,369] name[369,374] ,[374,375] name[376,381] )[381,382] {[383,384] var[386,389] name[390,396] =[397,398] name[399,408] ([408,409] name[409,414] )[414,415] ;[415,416] name[418,423] ([423,424] regexp[424,427|425,426]=/a/ +/-[428,429] string[430,433|431,432]="b" ,[433,434] name[435,441] )[441,442] ;[442,443] }[444,445] name[446,452] .[452,453] name[453,460] =[461,462] {[463,464] name[465,475] ,[475,476] name[477,491] ,[491,492] name[493,507] }[508,509] ;[509,510] end=511
```

## parses: tree

```
Program[0,511] sourceType="module"
  body[0]: FunctionDeclaration[0,245]
    id: Identifier[9,19] name="warnUnsafe"
    params[0]: Identifier[20,25] name="names"
    params[1]: Identifier[27,32] name="error"
    body: BlockStatement[34,245]
      body: IfStatement[37,243]
        test: BinaryExpression[41,55] operator=">"
          left: MemberExpression[41,51]
            object: Identifier[41,46] name="names"
            property: Identifier[47,51] name="size"
          right: Literal[54,55] value=0 raw="0"
        consequent: BlockStatement[57,243]
          body[0]: VariableDeclaration[61,91] kind="var"
            declarations: VariableDeclarator[65,90]
              id: Identifier[65,71] name="sorted"
              init: CallExpression[74,90]
                callee: Identifier[74,83] name="sortNames"
                arguments: Identifier[84,89] name="names"
          body[1]: ExpressionStatement[94,240]
            expression: CallExpression[94,239]
              callee: Identifier[94,99] name="error"
              arguments[0]: BinaryExpression[104,224] operator="+"
                left: Literal[104,173] value="Using UNSAFE_componentWillMount in strict mode is not recommended. " raw="\"Using UNSAFE_componentWillMount in strict mode is not recommended. \""
                right: Literal[180,224] value="Please update the following components: %s" raw="\"Please update the following components: %s\""
              arguments[1]: Identifier[229,235] name="sorted"
  body[1]: FunctionDeclaration[246,344]
    id: Identifier[255,269] name="keepsBigIntSum"
    params[0]: Identifier[270,275] name="names"
    params[1]: Identifier[277,282] name="error"
    body: BlockStatement[284,344]
      body[0]: VariableDeclaration[287,317] kind="var"
        declarations: VariableDeclarator[291,316]
          id: Identifier[291,297] name="sorted"
          init: CallExpression[300,316]
            callee: Identifier[300,309] name="sortNames"
            arguments: Identifier[310,315] name="names"
      body[1]: ExpressionStatement[319,342]
        expression: CallExpression[319,341]
          callee: Identifier[319,324] name="error"
          arguments[0]: BinaryExpression[325,332] operator="+"
            left: Literal[325,327] value=1n raw="1n"
            right: Literal[330,332] value=2n raw="2n"
          arguments[1]: Identifier[334,340] name="sorted"
  body[2]: FunctionDeclaration[345,445]
    id: Identifier[354,368] name="keepsRegExpSum"
    params[0]: Identifier[369,374] name="names"
    params[1]: Identifier[376,381] name="error"
    body: BlockStatement[383,445]
      body[0]: VariableDeclaration[386,416] kind="var"
        declarations: VariableDeclarator[390,415]
          id: Identifier[390,396] name="sorted"
          init: CallExpression[399,415]
            callee: Identifier[399,408] name="sortNames"
            arguments: Identifier[409,414] name="names"
      body[1]: ExpressionStatement[418,443]
        expression: CallExpression[418,442]
          callee: Identifier[418,423] name="error"
          arguments[0]: BinaryExpression[424,433] operator="+"
            left: Literal[424,427] raw="/a/"
            right: Literal[430,433] value="b" raw="\"b\""
          arguments[1]: Identifier[435,441] name="sorted"
  body[3]: ExpressionStatement[446,510]
    expression: AssignmentExpression[446,509] operator="="
      left: MemberExpression[446,460]
        object: Identifier[446,452] name="module"
        property: Identifier[453,460] name="exports"
      right: ObjectExpression[463,509]
        properties[0]: Property[465,475] shorthand kind="init"
          key: Identifier[465,475] name="warnUnsafe"
          value: Identifier[465,475] name="warnUnsafe"
        properties[1]: Property[477,491] shorthand kind="init"
          key: Identifier[477,491] name="keepsBigIntSum"
          value: Identifier[477,491] name="keepsBigIntSum"
        properties[2]: Property[493,507] shorthand kind="init"
          key: Identifier[493,507] name="keepsRegExpSum"
          value: Identifier[493,507] name="keepsRegExpSum"
```

## prints {"mode":"beautify"}: code

```
function warnUnsafe(names, error) {
  if (names.size > 0) {
    var sorted = sortNames(names);
    error(
      "Using UNSAFE_componentWillMount in strict mode is not recommended. " +
        "Please update the following components: %s",
      sorted
    );
  }
}
function keepsBigIntSum(names, error) {
  var sorted = sortNames(names);
  error(1n + 2n, sorted);
}
function keepsRegExpSum(names, error) {
  var sorted = sortNames(names);
  error(/a/ + "b", sorted);
}
module.exports = {
  warnUnsafe: warnUnsafe,
  keepsBigIntSum: keepsBigIntSum,
  keepsRegExpSum: keepsRegExpSum,
};
```

## prints {"mode":"minify"}: code

```
function warnUnsafe(names,error){if(names.size>0){var sorted=sortNames(names);error("Using UNSAFE_componentWillMount in strict mode is not recommended. "+"Please update the following components: %s",sorted)}}function keepsBigIntSum(names,error){var sorted=sortNames(names);error(1n+2n,sorted)}function keepsRegExpSum(names,error){var sorted=sortNames(names);error(/a/+"b",sorted)}module.exports={warnUnsafe:warnUnsafe,keepsBigIntSum:keepsBigIntSum,keepsRegExpSum:keepsRegExpSum};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function warnUnsafe(names,error){names.size>0&&error("Using UNSAFE_componentWillMount in strict mode is not recommended. Please update the following components: %s",sortNames(names))}function keepsBigIntSum(names,error){var sorted=sortNames(names);error(3n,sorted)}function keepsRegExpSum(names,error){var sorted=sortNames(names);error("/a/b",sorted)}module.exports={warnUnsafe:warnUnsafe,keepsBigIntSum:keepsBigIntSum,keepsRegExpSum:keepsRegExpSum};
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function warnUnsafe(names,error){names.size>0&&error(`Using UNSAFE_componentWillMount in strict mode is not recommended. Please update the following components: %s`,sortNames(names))}function keepsBigIntSum(names,error){var sorted=sortNames(names);error(3n,sorted)}function keepsRegExpSum(names,error){var sorted=sortNames(names);error(`/a/b`,sorted)}module.exports={warnUnsafe,keepsBigIntSum,keepsRegExpSum};
```

## prints {"mode":"copy"}: code

```
function warnUnsafe(names, error) {
	if (names.size > 0) {
		var sorted = sortNames(names);
		error(
			"Using UNSAFE_componentWillMount in strict mode is not recommended. " +
				"Please update the following components: %s",
			sorted
		);
	}
}
function keepsBigIntSum(names, error) {
	var sorted = sortNames(names);
	error(1n + 2n, sorted);
}
function keepsRegExpSum(names, error) {
	var sorted = sortNames(names);
	error(/a/ + "b", sorted);
}
module.exports = { warnUnsafe, keepsBigIntSum, keepsRegExpSum };

```
