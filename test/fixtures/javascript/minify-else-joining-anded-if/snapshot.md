## tokenizes: tokens

```
function[0,8] name[9,27] ([27,28] name[28,36] ,[36,37] name[38,45] )[45,46] {[47,48] var[50,53] name[54,65] ;[65,66] if[68,70] ([71,72] name[72,77] .[77,78] name[78,85] ([85,86] name[86,94] )[94,95] )[95,96] {[97,98] name[101,112] =[113,114] name[115,123] .[123,124] name[124,135] ;[135,136] if[139,141] ([142,143] typeof[147,153] name[154,165] ==/!=/===/!==[166,168] string[169,179|170,178]="function" &&[180,182] ([186,187] name[187,198] ==/!=/===/!==[199,202] name[203,208] ||[209,211] name[212,217] .[217,218] name[218,225] ([225,226] name[226,237] .[237,238] name[238,247] )[247,248] )[248,249] )[252,253] name[257,268] =[269,270] name[271,280] ;[280,281] else[284,288] if[289,291] ([292,293] typeof[293,299] name[300,311] ==/!=/===/!==[312,314] string[315,323|316,322]="object" &&[324,326] name[327,338] )[338,339] {[340,341] name[345,356] =[357,358] name[359,370] [[370,371] name[371,378] ][378,379] ;[379,380] if[384,386] ([387,388] name[388,399] ==/!=/===/!==[400,403] null[404,408] )[408,409] name[410,421] =[422,423] name[424,433] ;[433,434] }[437,438] }[440,441] return[443,449] name[450,461] ==/!=/===/!==[462,465] name[466,475] ?[476,477] name[478,483] :[484,485] name[486,497] ;[497,498] }[499,500] function[501,509] name[510,521] ([521,522] name[522,523] ,[523,524] name[525,526] ,[526,527] name[528,529] ,[529,530] name[531,532] )[532,533] {[534,535] var[537,540] name[541,546] =[547,548] num[549,550] ;[550,551] if[553,555] ([556,557] name[557,558] )[558,559] name[560,565] =[566,567] num[568,569] ;[569,570] else[572,576] if[577,579] ([580,581] name[581,582] ||[583,585] name[586,587] )[587,588] {[589,590] if[593,595] ([596,597] name[597,598] )[598,599] name[600,605] =[606,607] num[608,609] ;[609,610] }[612,613] return[615,621] name[622,627] ;[627,628] }[629,630] name[631,638] .[638,639] name[639,642] ([642,643] name[645,663] ([663,664] [[664,665] ][665,666] ,[666,667] string[668,671|669,670]="s" )[671,672] ==/!=/===/!==[673,676] name[677,682] ,[682,683] name[685,703] ([703,704] {[704,705] }[705,706] ,[706,707] string[708,711|709,710]="s" )[711,712] ==/!=/===/!==[713,716] name[717,722] ,[722,723] name[725,736] ([736,737] num[737,738] ,[738,739] num[740,741] ,[741,742] num[743,744] ,[744,745] num[746,747] )[747,748] ,[748,749] name[751,762] ([762,763] num[763,764] ,[764,765] num[766,767] ,[767,768] num[769,770] ,[770,771] num[772,773] )[773,774] )[775,776] ;[776,777] end=778
```

## parses: tree

```
Program[0,778] sourceType="module"
  body[0]: FunctionDeclaration[0,500]
    id: Identifier[9,27] name="speciesConstructor"
    params[0]: Identifier[28,36] name="original"
    params[1]: Identifier[38,45] name="species"
    body: BlockStatement[47,500]
      body[0]: VariableDeclaration[50,66] kind="var"
        declarations: VariableDeclarator[54,65]
          id: Identifier[54,65] name="Constructor"
      body[1]: IfStatement[68,441]
        test: CallExpression[72,95]
          callee: MemberExpression[72,85]
            object: Identifier[72,77] name="Array"
            property: Identifier[78,85] name="isArray"
          arguments: Identifier[86,94] name="original"
        consequent: BlockStatement[97,441]
          body[0]: ExpressionStatement[101,136]
            expression: AssignmentExpression[101,135] operator="="
              left: Identifier[101,112] name="Constructor"
              right: MemberExpression[115,135]
                object: Identifier[115,123] name="original"
                property: Identifier[124,135] name="constructor"
          body[1]: IfStatement[139,438]
            test: LogicalExpression[147,249] operator="&&"
              left: BinaryExpression[147,179] operator="=="
                left: UnaryExpression[147,165] prefix operator="typeof"
                  argument: Identifier[154,165] name="Constructor"
                right: Literal[169,179] value="function" raw="\"function\""
              right: LogicalExpression[187,248] operator="||"
                left: BinaryExpression[187,208] operator="==="
                  left: Identifier[187,198] name="Constructor"
                  right: Identifier[203,208] name="Array"
                right: CallExpression[212,248]
                  callee: MemberExpression[212,225]
                    object: Identifier[212,217] name="Array"
                    property: Identifier[218,225] name="isArray"
                  arguments: MemberExpression[226,247]
                    object: Identifier[226,237] name="Constructor"
                    property: Identifier[238,247] name="prototype"
            consequent: ExpressionStatement[257,281]
              expression: AssignmentExpression[257,280] operator="="
                left: Identifier[257,268] name="Constructor"
                right: Identifier[271,280] name="undefined"
            alternate: IfStatement[289,438]
              test: LogicalExpression[293,338] operator="&&"
                left: BinaryExpression[293,323] operator="=="
                  left: UnaryExpression[293,311] prefix operator="typeof"
                    argument: Identifier[300,311] name="Constructor"
                  right: Literal[315,323] value="object" raw="\"object\""
                right: Identifier[327,338] name="Constructor"
              consequent: BlockStatement[340,438]
                body[0]: ExpressionStatement[345,380]
                  expression: AssignmentExpression[345,379] operator="="
                    left: Identifier[345,356] name="Constructor"
                    right: MemberExpression[359,379] computed
                      object: Identifier[359,370] name="Constructor"
                      property: Identifier[371,378] name="species"
                body[1]: IfStatement[384,434]
                  test: BinaryExpression[388,408] operator="==="
                    left: Identifier[388,399] name="Constructor"
                    right: Literal[404,408] raw="null"
                  consequent: ExpressionStatement[410,434]
                    expression: AssignmentExpression[410,433] operator="="
                      left: Identifier[410,421] name="Constructor"
                      right: Identifier[424,433] name="undefined"
      body[2]: ReturnStatement[443,498]
        argument: ConditionalExpression[450,497]
          test: BinaryExpression[450,475] operator="==="
            left: Identifier[450,461] name="Constructor"
            right: Identifier[466,475] name="undefined"
          consequent: Identifier[478,483] name="Array"
          alternate: Identifier[486,497] name="Constructor"
  body[1]: FunctionDeclaration[501,630]
    id: Identifier[510,521] name="keepsOrTest"
    params[0]: Identifier[522,523] name="a"
    params[1]: Identifier[525,526] name="b"
    params[2]: Identifier[528,529] name="c"
    params[3]: Identifier[531,532] name="d"
    body: BlockStatement[534,630]
      body[0]: VariableDeclaration[537,551] kind="var"
        declarations: VariableDeclarator[541,550]
          id: Identifier[541,546] name="value"
          init: Literal[549,550] value=1 raw="1"
      body[1]: IfStatement[553,613]
        test: Identifier[557,558] name="a"
        consequent: ExpressionStatement[560,570]
          expression: AssignmentExpression[560,569] operator="="
            left: Identifier[560,565] name="value"
            right: Literal[568,569] value=2 raw="2"
        alternate: IfStatement[577,613]
          test: LogicalExpression[581,587] operator="||"
            left: Identifier[581,582] name="b"
            right: Identifier[586,587] name="d"
          consequent: BlockStatement[589,613]
            body: IfStatement[593,610]
              test: Identifier[597,598] name="c"
              consequent: ExpressionStatement[600,610]
                expression: AssignmentExpression[600,609] operator="="
                  left: Identifier[600,605] name="value"
                  right: Literal[608,609] value=2 raw="2"
      body[2]: ReturnStatement[615,628]
        argument: Identifier[622,627] name="value"
  body[2]: ExpressionStatement[631,777]
    expression: CallExpression[631,776]
      callee: MemberExpression[631,642]
        object: Identifier[631,638] name="console"
        property: Identifier[639,642] name="log"
      arguments[0]: BinaryExpression[645,682] operator="==="
        left: CallExpression[645,672]
          callee: Identifier[645,663] name="speciesConstructor"
          arguments[0]: ArrayExpression[664,666]
          arguments[1]: Literal[668,671] value="s" raw="\"s\""
        right: Identifier[677,682] name="Array"
      arguments[1]: BinaryExpression[685,722] operator="==="
        left: CallExpression[685,712]
          callee: Identifier[685,703] name="speciesConstructor"
          arguments[0]: ObjectExpression[704,706]
          arguments[1]: Literal[708,711] value="s" raw="\"s\""
        right: Identifier[717,722] name="Array"
      arguments[2]: CallExpression[725,748]
        callee: Identifier[725,736] name="keepsOrTest"
        arguments[0]: Literal[737,738] value=0 raw="0"
        arguments[1]: Literal[740,741] value=0 raw="0"
        arguments[2]: Literal[743,744] value=1 raw="1"
        arguments[3]: Literal[746,747] value=1 raw="1"
      arguments[3]: CallExpression[751,774]
        callee: Identifier[751,762] name="keepsOrTest"
        arguments[0]: Literal[763,764] value=0 raw="0"
        arguments[1]: Literal[766,767] value=1 raw="1"
        arguments[2]: Literal[769,770] value=0 raw="0"
        arguments[3]: Literal[772,773] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function speciesConstructor(original, species) {
  var Constructor;
  if (Array.isArray(original)) {
    Constructor = original.constructor;
    if (
      typeof Constructor == "function" &&
        (Constructor === Array || Array.isArray(Constructor.prototype))
    ) Constructor = undefined; else if (
      typeof Constructor == "object" && Constructor
    ) {
      Constructor = Constructor[species];
      if (Constructor === null) Constructor = undefined;
    }
  }
  return Constructor === undefined ? Array : Constructor;
}
function keepsOrTest(a, b, c, d) {
  var value = 1;
  if (a) value = 2; else if (b || d) {
    if (c) value = 2;
  }
  return value;
}
console.log(
  speciesConstructor([], "s") === Array,
  speciesConstructor({}, "s") === Array,
  keepsOrTest(0, 0, 1, 1),
  keepsOrTest(0, 1, 0, 0)
);
```

## prints {"mode":"minify"}: code

```
function speciesConstructor(original,species){var Constructor;if(Array.isArray(original)){Constructor=original.constructor;if(typeof Constructor=="function"&&(Constructor===Array||Array.isArray(Constructor.prototype)))Constructor=undefined;else if(typeof Constructor=="object"&&Constructor){Constructor=Constructor[species];if(Constructor===null)Constructor=undefined}}return Constructor===undefined?Array:Constructor}function keepsOrTest(a,b,c,d){var value=1;if(a)value=2;else if(b||d){if(c)value=2}return value}console.log(speciesConstructor([],"s")===Array,speciesConstructor({},"s")===Array,keepsOrTest(0,0,1,1),keepsOrTest(0,1,0,0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function speciesConstructor(original,species){var Constructor;if(Array.isArray(original))if("function"==typeof(Constructor=original.constructor)&&(Constructor===Array||Array.isArray(Constructor.prototype))||"object"==typeof Constructor&&Constructor&&(Constructor=Constructor[species])===null)Constructor=void 0;return Constructor===void 0?Array:Constructor}function keepsOrTest(a,b,c,d){var value=1;if(a)value=2;else if(b||d)if(c)value=2;return value}console.log(speciesConstructor([],"s")===Array,speciesConstructor({},"s")===Array,keepsOrTest(0,0,1,1),keepsOrTest(0,1,0,0));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function speciesConstructor(original,species){var Constructor;if(Array.isArray(original))if(`function`==typeof(Constructor=original.constructor)&&(Constructor===Array||Array.isArray(Constructor.prototype))||`object`==typeof Constructor&&Constructor&&(Constructor=Constructor[species])===null)Constructor=void 0;return Constructor===void 0?Array:Constructor}function keepsOrTest(a,b,c,d){var value=1;if(a)value=2;else if(b||d)if(c)value=2;return value}console.log(speciesConstructor([],`s`)===Array,speciesConstructor({},`s`)===Array,keepsOrTest(0,0,1,1),keepsOrTest(0,1,0,0));
```

## prints {"mode":"copy"}: code

```
function speciesConstructor(original, species) {
	var Constructor;
	if (Array.isArray(original)) {
		Constructor = original.constructor;
		if (
			typeof Constructor == "function" &&
			(Constructor === Array || Array.isArray(Constructor.prototype))
		)
			Constructor = undefined;
		else if (typeof Constructor == "object" && Constructor) {
			Constructor = Constructor[species];
			if (Constructor === null) Constructor = undefined;
		}
	}
	return Constructor === undefined ? Array : Constructor;
}
function keepsOrTest(a, b, c, d) {
	var value = 1;
	if (a) value = 2;
	else if (b || d) {
		if (c) value = 2;
	}
	return value;
}
console.log(
	speciesConstructor([], "s") === Array,
	speciesConstructor({}, "s") === Array,
	keepsOrTest(0, 0, 1, 1),
	keepsOrTest(0, 1, 0, 0)
);

```
