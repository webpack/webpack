## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] const[10,15] name[16,21] =[22,23] [[24,25] ][25,26] ;[26,27] const[29,34] name[35,39] =[40,41] new[42,45] name[46,51] ([51,52] function[52,60] ([61,62] )[62,63] {[64,65] }[65,66] ,[66,67] {[68,69] name[72,75] ([75,76] name[76,82] ,[82,83] name[84,87] )[87,88] {[89,90] name[94,99] .[99,100] name[100,104] ([104,105] name[105,111] ([111,112] name[112,115] )[115,116] )[116,117] ;[117,118] return[122,128] name[129,135] [[135,136] name[136,139] ][139,140] ;[140,141] }[144,145] }[147,148] )[148,149] ;[149,150] ([152,153] function[153,161] ([162,163] name[163,171] )[171,172] {[173,174] ([177,178] class[178,183] extends[184,191] name[192,200] {[201,202] }[202,203] )[203,204] ;[204,205] }[207,208] )[208,209] ([209,210] name[210,214] )[214,215] ;[215,216] name[218,225] .[225,226] name[226,229] ([229,230] name[230,235] .[235,236] name[236,240] ([240,241] )[241,242] )[242,243] ;[243,244] }[245,246] )[246,247] ([247,248] )[248,249] ;[249,250] end=251
```

## parses: tree

```
Program[0,251] sourceType="module"
  body: ExpressionStatement[0,250]
    expression: CallExpression[0,249]
      callee: ArrowFunctionExpression[1,246]
        body: BlockStatement[7,246]
          body[0]: VariableDeclaration[10,27] kind="const"
            declarations: VariableDeclarator[16,26]
              id: Identifier[16,21] name="reads"
              init: ArrayExpression[24,26]
          body[1]: VariableDeclaration[29,150] kind="const"
            declarations: VariableDeclarator[35,149]
              id: Identifier[35,39] name="Base"
              init: NewExpression[42,149]
                callee: Identifier[46,51] name="Proxy"
                arguments[0]: FunctionExpression[52,66]
                  body: BlockStatement[64,66]
                arguments[1]: ObjectExpression[68,148]
                  properties: Property[72,145] method kind="init"
                    key: Identifier[72,75] name="get"
                    value: FunctionExpression[75,145]
                      params[0]: Identifier[76,82] name="target"
                      params[1]: Identifier[84,87] name="key"
                      body: BlockStatement[89,145]
                        body[0]: ExpressionStatement[94,118]
                          expression: CallExpression[94,117]
                            callee: MemberExpression[94,104]
                              object: Identifier[94,99] name="reads"
                              property: Identifier[100,104] name="push"
                            arguments: CallExpression[105,116]
                              callee: Identifier[105,111] name="String"
                              arguments: Identifier[112,115] name="key"
                        body[1]: ReturnStatement[122,141]
                          argument: MemberExpression[129,140] computed
                            object: Identifier[129,135] name="target"
                            property: Identifier[136,139] name="key"
          body[2]: ExpressionStatement[152,216]
            expression: CallExpression[152,215]
              callee: FunctionExpression[153,208]
                params: Identifier[163,171] name="Heritage"
                body: BlockStatement[173,208]
                  body: ExpressionStatement[177,205]
                    expression: ClassExpression[178,203]
                      superClass: Identifier[192,200] name="Heritage"
                      body: ClassBody[201,203]
              arguments: Identifier[210,214] name="Base"
          body[3]: ExpressionStatement[218,244]
            expression: CallExpression[218,243]
              callee: MemberExpression[218,229]
                object: Identifier[218,225] name="console"
                property: Identifier[226,229] name="log"
              arguments: CallExpression[230,242]
                callee: MemberExpression[230,240]
                  object: Identifier[230,235] name="reads"
                  property: Identifier[236,240] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    const reads = [];
    const Base =
      new Proxy(
        function () {},
        {
          get(target, key) {
            reads.push(String(key));
            return target[key];
          },
        }
      );
    (
      function (Heritage) {
        (class extends Heritage {});
      }
    )(Base);
    console.log(reads.join());
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{const reads=[];const Base=new Proxy(function(){},{get(target,key){reads.push(String(key));return target[key]}});(function(Heritage){(class extends Heritage{})})(Base);console.log(reads.join())})();
```

## prints {"mode":"minify","compress":{"pureGetters":false},"mangle":false}: code

```
{let reads=[],Base=new Proxy(function(){},{get(target,key){return reads.push(String(key)),target[key]}});!function(Heritage){(class extends Heritage{})}(Base),console.log(reads.join())}
```

## prints {"mode":"copy"}: code

```
(() => {
	const reads = [];
	const Base = new Proxy(function () {}, {
		get(target, key) {
			reads.push(String(key));
			return target[key];
		}
	});
	(function (Heritage) {
		(class extends Heritage {});
	})(Base);
	console.log(reads.join());
})();

```
