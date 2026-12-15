## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,34] ([34,35] name[35,41] )[41,42] {[43,44] {[47,48] return[52,58] name[59,65] .[65,66] name[66,73] ;[73,74] }[77,78] }[80,81] function[83,91] name[92,106] ([106,107] name[107,113] )[113,114] {[115,116] {[119,120] {[124,125] name[130,136] .[136,137] name[137,142] ++/--[142,144] ;[144,145] return[150,156] name[157,163] .[163,164] name[164,171] ;[171,172] }[176,177] }[180,181] }[183,184] function[186,194] name[195,199] ([199,200] name[200,206] )[206,207] {[208,209] var[212,215] name[216,223] =[224,225] name[226,235] ([235,236] name[236,242] )[242,243] ;[243,244] var[247,250] name[251,258] =[259,260] name[261,275] ([275,276] name[276,282] )[282,283] ;[283,284] name[287,294] .[294,295] name[295,298] ([298,299] name[299,306] ,[306,307] name[308,315] ,[315,316] name[317,323] .[323,324] name[324,329] )[329,330] ;[330,331] }[333,334] name[336,340] ([340,341] {[341,342] name[343,350] :[350,351] num[352,353] ,[353,354] name[355,360] :[360,361] num[362,363] }[364,365] )[365,366] ;[366,367] }[368,369] )[369,370] ([370,371] )[371,372] ;[372,373] end=374
```

## parses: tree

```
Program[0,374] sourceType="module"
  body: ExpressionStatement[0,373]
    expression: CallExpression[0,372]
      callee: FunctionExpression[1,369]
        body: BlockStatement[13,369]
          body[0]: FunctionDeclaration[16,81]
            id: Identifier[25,34] name="versionOf"
            params: Identifier[35,41] name="source"
            body: BlockStatement[43,81]
              body: BlockStatement[47,78]
                body: ReturnStatement[52,74]
                  argument: MemberExpression[59,73]
                    object: Identifier[59,65] name="source"
                    property: Identifier[66,73] name="version"
          body[1]: FunctionDeclaration[83,184]
            id: Identifier[92,106] name="countedVersion"
            params: Identifier[107,113] name="source"
            body: BlockStatement[115,184]
              body: BlockStatement[119,181]
                body: BlockStatement[124,177]
                  body[0]: ExpressionStatement[130,145]
                    expression: UpdateExpression[130,144] operator="++"
                      argument: MemberExpression[130,142]
                        object: Identifier[130,136] name="source"
                        property: Identifier[137,142] name="reads"
                  body[1]: ReturnStatement[150,172]
                    argument: MemberExpression[157,171]
                      object: Identifier[157,163] name="source"
                      property: Identifier[164,171] name="version"
          body[2]: FunctionDeclaration[186,334]
            id: Identifier[195,199] name="read"
            params: Identifier[200,206] name="source"
            body: BlockStatement[208,334]
              body[0]: VariableDeclaration[212,244] kind="var"
                declarations: VariableDeclarator[216,243]
                  id: Identifier[216,223] name="version"
                  init: CallExpression[226,243]
                    callee: Identifier[226,235] name="versionOf"
                    arguments: Identifier[236,242] name="source"
              body[1]: VariableDeclaration[247,284] kind="var"
                declarations: VariableDeclarator[251,283]
                  id: Identifier[251,258] name="counted"
                  init: CallExpression[261,283]
                    callee: Identifier[261,275] name="countedVersion"
                    arguments: Identifier[276,282] name="source"
              body[2]: ExpressionStatement[287,331]
                expression: CallExpression[287,330]
                  callee: MemberExpression[287,298]
                    object: Identifier[287,294] name="console"
                    property: Identifier[295,298] name="log"
                  arguments[0]: Identifier[299,306] name="version"
                  arguments[1]: Identifier[308,315] name="counted"
                  arguments[2]: MemberExpression[317,329]
                    object: Identifier[317,323] name="source"
                    property: Identifier[324,329] name="reads"
          body[3]: ExpressionStatement[336,367]
            expression: CallExpression[336,366]
              callee: Identifier[336,340] name="read"
              arguments: ObjectExpression[341,365]
                properties[0]: Property[343,353] kind="init"
                  key: Identifier[343,350] name="version"
                  value: Literal[352,353] value=2 raw="2"
                properties[1]: Property[355,363] kind="init"
                  key: Identifier[355,360] name="reads"
                  value: Literal[362,363] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function versionOf(source) {
      {
        return source.version;
      }
    }
    function countedVersion(source) {
      {
        {
          source.reads++;
          return source.version;
        }
      }
    }
    function read(source) {
      var version = versionOf(source);
      var counted = countedVersion(source);
      console.log(version, counted, source.reads);
    }
    read({ version: 2, reads: 0 });
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function versionOf(source){{return source.version}}function countedVersion(source){{{source.reads++;return source.version}}}function read(source){var version=versionOf(source);var counted=countedVersion(source);console.log(version,counted,source.reads)}read({version:2,reads:0})})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(source){var version=source.version,counted=(source.reads++,source.version);console.log(version,counted,source.reads)})({version:2,reads:0});
```

## prints {"mode":"copy"}: code

```
(function () {
	function versionOf(source) {
		{
			return source.version;
		}
	}
	function countedVersion(source) {
		{
			{
				source.reads++;
				return source.version;
			}
		}
	}
	function read(source) {
		var version = versionOf(source);
		var counted = countedVersion(source);
		console.log(version, counted, source.reads);
	}
	read({ version: 2, reads: 0 });
})();

```
