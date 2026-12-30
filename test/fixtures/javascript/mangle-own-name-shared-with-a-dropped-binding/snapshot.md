## tokenizes: tokens

```
comment[0,80|2,80|0,2]// comment[81,160|83,160|81,83]// comment[161,209|163,209|161,163]// const[210,215] name[216,219] =[220,221] [[222,223] ][223,224] ;[224,225] function[226,234] name[235,240] ([240,241] name[241,242] )[242,243] {[244,245] name[247,248] ++/--[248,250] ;[250,251] name[253,256] .[256,257] name[257,261] ([261,262] ([265,266] function[266,274] name[275,276] ([276,277] name[277,278] )[278,279] {[280,281] var[285,288] name[289,290] =[291,292] name[293,294] ;[294,295] name[299,302] .[302,303] name[303,307] ([307,308] string[308,313|309,312]="run" )[313,314] ;[314,315] return[319,325] name[326,327] ;[327,328] }[331,332] )[332,333] ([333,334] num[334,335] )[335,336] )[338,339] ;[339,340] }[341,342] name[343,348] ([348,349] num[349,350] )[350,351] ;[351,352] try[353,356] {[357,358] throw[360,365] num[366,367] ;[367,368] }[369,370] catch[371,376] ([377,378] name[378,382] )[382,383] {[384,385] name[387,390] .[390,391] name[391,395] ([395,396] ([399,400] function[400,408] name[409,410] ([410,411] name[411,412] )[412,413] {[414,415] var[419,422] name[423,424] =[425,426] name[427,428] ;[428,429] var[433,436] name[437,438] =[439,440] name[441,445] ;[445,446] return[450,456] name[457,461] ;[461,462] }[465,466] )[466,467] ([467,468] name[468,472] )[472,473] )[475,476] ;[476,477] }[478,479] name[480,487] .[487,488] name[488,491] ([491,492] name[492,495] .[495,496] name[496,500] ([500,501] )[501,502] )[502,503] ;[503,504] end=505
```

## parses: tree

```
Program[0,505] sourceType="module"
  body[0]: VariableDeclaration[210,225] kind="const"
    declarations: VariableDeclarator[216,224]
      id: Identifier[216,219] name="log"
      init: ArrayExpression[222,224]
  body[1]: FunctionDeclaration[226,342]
    id: Identifier[235,240] name="outer"
    params: Identifier[241,242] name="e"
    body: BlockStatement[244,342]
      body[0]: ExpressionStatement[247,251]
        expression: UpdateExpression[247,250] operator="++"
          argument: Identifier[247,248] name="e"
      body[1]: ExpressionStatement[253,340]
        expression: CallExpression[253,339]
          callee: MemberExpression[253,261]
            object: Identifier[253,256] name="log"
            property: Identifier[257,261] name="push"
          arguments: CallExpression[265,336]
            callee: FunctionExpression[266,332]
              id: Identifier[275,276] name="t"
              params: Identifier[277,278] name="t"
              body: BlockStatement[280,332]
                body[0]: VariableDeclaration[285,295] kind="var"
                  declarations: VariableDeclarator[289,294]
                    id: Identifier[289,290] name="t"
                    init: Identifier[293,294] name="e"
                body[1]: ExpressionStatement[299,315]
                  expression: CallExpression[299,314]
                    callee: MemberExpression[299,307]
                      object: Identifier[299,302] name="log"
                      property: Identifier[303,307] name="push"
                    arguments: Literal[308,313] value="run" raw="\"run\""
                body[2]: ReturnStatement[319,328]
                  argument: Identifier[326,327] name="e"
            arguments: Literal[334,335] value=1 raw="1"
  body[2]: ExpressionStatement[343,352]
    expression: CallExpression[343,351]
      callee: Identifier[343,348] name="outer"
      arguments: Literal[349,350] value=1 raw="1"
  body[3]: TryStatement[353,479]
    block: BlockStatement[357,370]
      body: ThrowStatement[360,368]
        argument: Literal[366,367] value=5 raw="5"
    handler: CatchClause[371,479]
      param: Identifier[378,382] name="item"
      body: BlockStatement[384,479]
        body: ExpressionStatement[387,477]
          expression: CallExpression[387,476]
            callee: MemberExpression[387,395]
              object: Identifier[387,390] name="log"
              property: Identifier[391,395] name="push"
            arguments: CallExpression[399,473]
              callee: FunctionExpression[400,466]
                id: Identifier[409,410] name="e"
                params: Identifier[411,412] name="t"
                body: BlockStatement[414,466]
                  body[0]: VariableDeclaration[419,429] kind="var"
                    declarations: VariableDeclarator[423,428]
                      id: Identifier[423,424] name="e"
                      init: Identifier[427,428] name="t"
                  body[1]: VariableDeclaration[433,446] kind="var"
                    declarations: VariableDeclarator[437,445]
                      id: Identifier[437,438] name="t"
                      init: Identifier[441,445] name="item"
                  body[2]: ReturnStatement[450,462]
                    argument: Identifier[457,461] name="item"
              arguments: Identifier[468,472] name="item"
  body[4]: ExpressionStatement[480,504]
    expression: CallExpression[480,503]
      callee: MemberExpression[480,491]
        object: Identifier[480,487] name="console"
        property: Identifier[488,491] name="log"
      arguments: CallExpression[492,502]
        callee: MemberExpression[492,500]
          object: Identifier[492,495] name="log"
          property: Identifier[496,500] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
function outer(e) {
  e++;
  log.push(
    function t(t) {
      var t = e;
      log.push("run");
      return e;
    }(1)
  );
}
outer(1);
try {
  throw 5;
} catch (item) {
  log.push(
    function e(t) {
      var e = t;
      var t = item;
      return item;
    }(item)
  );
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];function outer(e){e++;log.push(function t(t){var t=e;log.push("run");return e}(1))}outer(1);try{throw 5}catch(item){log.push(function e(t){var e=t;var t=item;return item}(item))}console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
const log=[];function outer(t){t++,log.push(function(e){return log.push("run"),t}())}outer(1);try{throw 5}catch(t){log.push(function(o){return t,t}())}console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"keepFnames":true},"mangle":{}}: code

```
const log=[];function outer(t){t++,log.push(function e(e){return log.push("run"),t}())}outer(1);try{throw 5}catch(t){log.push(function e(o){return t,t}())}console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{"keepFnames":true},"mangle":{"keepFnames":true}}: code

```
const log=[];function outer(o){o++,log.push(function t(t){return log.push("run"),o}())}outer(1);try{throw 5}catch(o){log.push(function e(n){return o,o}())}console.log(log.join());
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{"toplevel":true}}: code

```
const t=[];function e(e){e++,t.push(function(o){return t.push("run"),e}())}e(1);try{throw 5}catch(e){t.push(function(t){return e,e}())}console.log(t.join());
```

## prints {"mode":"copy"}: code

```
// A function's own name shares its definition with a parameter or `var` spelled
// alike: one of them going leaves the other to print, so it still takes a name
// apart from what the function reads around it.
const log = [];
function outer(e) {
	e++;
	log.push(
		(function t(t) {
			var t = e;
			log.push("run");
			return e;
		})(1)
	);
}
outer(1);
try {
	throw 5;
} catch (item) {
	log.push(
		(function e(t) {
			var e = t;
			var t = item;
			return item;
		})(item)
	);
}
console.log(log.join());

```
