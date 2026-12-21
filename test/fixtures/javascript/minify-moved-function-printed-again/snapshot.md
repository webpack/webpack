## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,143|79,143|77,79]// ([144,145] function[145,153] ([154,155] )[155,156] {[157,158] name[160,170] .[170,171] name[171,175] =[176,177] name[178,184] ([184,185] name[185,195] .[195,196] name[196,202] )[202,203] ;[203,204] function[206,214] name[215,221] ([221,222] name[222,228] )[228,229] {[230,231] function[234,242] name[243,247] ([247,248] )[248,249] {[250,251] return[255,261] `[262,263] template[263,263] ${[263,265] name[265,271] }[271,272] template[272,273] ${[273,275] name[275,281] }[281,282] template[282,282] `[282,283] ;[283,284] }[287,288] function[291,299] name[300,306] ([306,307] name[307,313] )[313,314] {[315,316] name[320,326] [[326,327] num[327,328] ][328,329] =[330,331] name[332,336] ([336,337] )[337,338] ;[338,339] return[343,349] name[350,356] ;[356,357] }[360,361] return[364,370] {[371,372] name[373,379] }[380,381] ;[381,382] }[384,385] }[386,387] )[387,388] ([388,389] )[389,390] ;[390,391] name[392,399] .[399,400] name[400,403] ([403,404] name[404,408] .[408,409] name[409,418] ([418,419] name[419,429] .[429,430] name[430,434] .[434,435] name[435,441] ([441,442] [[442,443] num[443,444] ,[444,445] num[446,447] ][447,448] )[448,449] )[449,450] )[450,451] ;[451,452] end=453
```

## parses: tree

```
Program[0,453] sourceType="module"
  body[0]: ExpressionStatement[144,391]
    expression: CallExpression[144,390]
      callee: FunctionExpression[145,387]
        body: BlockStatement[157,387]
          body[0]: ExpressionStatement[160,204]
            expression: AssignmentExpression[160,203] operator="="
              left: MemberExpression[160,175]
                object: Identifier[160,170] name="globalThis"
                property: Identifier[171,175] name="made"
              right: CallExpression[178,203]
                callee: Identifier[178,184] name="create"
                arguments: MemberExpression[185,202]
                  object: Identifier[185,195] name="globalThis"
                  property: Identifier[196,202] name="prefix"
          body[1]: FunctionDeclaration[206,385]
            id: Identifier[215,221] name="create"
            params: Identifier[222,228] name="prefix"
            body: BlockStatement[230,385]
              body[0]: FunctionDeclaration[234,288]
                id: Identifier[243,247] name="make"
                body: BlockStatement[250,288]
                  body: ReturnStatement[255,284]
                    argument: TemplateLiteral[262,283]
                      quasis[0]: TemplateElement[263,263] value={"raw":"","cooked":""}
                      quasis[1]: TemplateElement[272,273] value={"raw":"!","cooked":"!"}
                      quasis[2]: TemplateElement[282,282] value={"raw":"","cooked":""} tail
                      expressions[0]: Identifier[265,271] name="prefix"
                      expressions[1]: Identifier[275,281] name="prefix"
              body[1]: FunctionDeclaration[291,361]
                id: Identifier[300,306] name="ensure"
                params: Identifier[307,313] name="values"
                body: BlockStatement[315,361]
                  body[0]: ExpressionStatement[320,339]
                    expression: AssignmentExpression[320,338] operator="="
                      left: MemberExpression[320,329] computed
                        object: Identifier[320,326] name="values"
                        property: Literal[327,328] value=0 raw="0"
                      right: CallExpression[332,338]
                        callee: Identifier[332,336] name="make"
                  body[1]: ReturnStatement[343,357]
                    argument: Identifier[350,356] name="values"
              body[2]: ReturnStatement[364,382]
                argument: ObjectExpression[371,381]
                  properties: Property[373,379] shorthand kind="init"
                    key: Identifier[373,379] name="ensure"
                    value: Identifier[373,379] name="ensure"
  body[1]: ExpressionStatement[392,452]
    expression: CallExpression[392,451]
      callee: MemberExpression[392,403]
        object: Identifier[392,399] name="console"
        property: Identifier[400,403] name="log"
      arguments: CallExpression[404,450]
        callee: MemberExpression[404,418]
          object: Identifier[404,408] name="JSON"
          property: Identifier[409,418] name="stringify"
        arguments: CallExpression[419,449]
          callee: MemberExpression[419,441]
            object: MemberExpression[419,434]
              object: Identifier[419,429] name="globalThis"
              property: Identifier[430,434] name="made"
            property: Identifier[435,441] name="ensure"
          arguments: ArrayExpression[442,448]
            elements[0]: Literal[443,444] value=1 raw="1"
            elements[1]: Literal[446,447] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    globalThis.made = create(globalThis.prefix);
    function create(prefix) {
      function make() {
        return `${prefix}!${prefix}`;
      }
      function ensure(values) {
        values[0] = make();
        return values;
      }
      return { ensure: ensure };
    }
  }
)();
console.log(JSON.stringify(globalThis.made.ensure([1, 2])));
```

## prints {"mode":"minify"}: code

```
(function(){globalThis.made=create(globalThis.prefix);function create(prefix){function make(){return`${prefix}!${prefix}`}function ensure(values){values[0]=make();return values}return{ensure:ensure}}})();console.log(JSON.stringify(globalThis.made.ensure([1,2])));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":false}: code

```
globalThis.made=function(prefix){return{ensure:function(values){return values[0]=`${prefix}!${prefix}`,values}}}(globalThis.prefix),console.log(JSON.stringify(globalThis.made.ensure([1,2])));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{}}: code

```
globalThis.made=function(e){return{ensure:function(n){return n[0]=`${e}!${e}`,n}}}(globalThis.prefix),console.log(JSON.stringify(globalThis.made.ensure([1,2])));
```

## prints {"mode":"copy"}: code

```
// A function printed where it stands prints again where it is returned, and
// with it the function moved into it, whose text is read by then.
(function () {
	globalThis.made = create(globalThis.prefix);
	function create(prefix) {
		function make() {
			return `${prefix}!${prefix}`;
		}
		function ensure(values) {
			values[0] = make();
			return values;
		}
		return { ensure };
	}
})();
console.log(JSON.stringify(globalThis.made.ensure([1, 2])));

```
