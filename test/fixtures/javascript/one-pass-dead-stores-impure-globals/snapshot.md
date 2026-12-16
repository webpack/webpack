## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,131|80,131|78,80]// var[132,135] name[136,140] =[141,142] num[143,144] ;[144,145] name[146,152] .[152,153] name[153,167] ([167,168] name[168,174] .[174,175] name[175,184] ,[184,185] string[186,198|187,197]="polyfilled" ,[198,199] {[200,201] name[203,206] ([206,207] )[207,208] {[209,210] name[213,217] ++/--[217,219] ;[219,220] }[222,223] ,[223,224] name[226,238] :[238,239] true[240,244] }[245,246] )[246,247] ;[247,248] function[249,257] name[258,263] ([263,264] )[264,265] {[266,267] ([269,270] {[270,271] }[271,272] )[272,273] .[273,274] name[274,284] =[285,286] num[287,288] ;[288,289] var[291,294] name[295,300] =[301,302] {[303,304] }[304,305] ;[305,306] name[308,313] .[313,314] name[314,324] =[325,326] num[327,328] ;[328,329] return[331,337] name[338,342] ;[342,343] }[344,345] name[346,353] .[353,354] name[354,357] ([357,358] name[358,363] ([363,364] )[364,365] )[365,366] ;[366,367] delete[368,374] name[375,381] .[381,382] name[382,391] .[391,392] name[392,402] ;[402,403] end=404
```

## parses: tree

```
Program[0,404] sourceType="module"
  body[0]: VariableDeclaration[132,145] kind="var"
    declarations: VariableDeclarator[136,144]
      id: Identifier[136,140] name="hits"
      init: Literal[143,144] value=0 raw="0"
  body[1]: ExpressionStatement[146,248]
    expression: CallExpression[146,247]
      callee: MemberExpression[146,167]
        object: Identifier[146,152] name="Object"
        property: Identifier[153,167] name="defineProperty"
      arguments[0]: MemberExpression[168,184]
        object: Identifier[168,174] name="Object"
        property: Identifier[175,184] name="prototype"
      arguments[1]: Literal[186,198] value="polyfilled" raw="\"polyfilled\""
      arguments[2]: ObjectExpression[200,246]
        properties[0]: Property[203,223] method kind="init"
          key: Identifier[203,206] name="set"
          value: FunctionExpression[206,223]
            body: BlockStatement[209,223]
              body: ExpressionStatement[213,220]
                expression: UpdateExpression[213,219] operator="++"
                  argument: Identifier[213,217] name="hits"
        properties[1]: Property[226,244] kind="init"
          key: Identifier[226,238] name="configurable"
          value: Literal[240,244] value=true raw="true"
  body[2]: FunctionDeclaration[249,345]
    id: Identifier[258,263] name="store"
    body: BlockStatement[266,345]
      body[0]: ExpressionStatement[269,289]
        expression: AssignmentExpression[269,288] operator="="
          left: MemberExpression[269,284]
            object: ObjectExpression[270,272]
            property: Identifier[274,284] name="polyfilled"
          right: Literal[287,288] value=1 raw="1"
      body[1]: VariableDeclaration[291,306] kind="var"
        declarations: VariableDeclarator[295,305]
          id: Identifier[295,300] name="fresh"
          init: ObjectExpression[303,305]
      body[2]: ExpressionStatement[308,329]
        expression: AssignmentExpression[308,328] operator="="
          left: MemberExpression[308,324]
            object: Identifier[308,313] name="fresh"
            property: Identifier[314,324] name="polyfilled"
          right: Literal[327,328] value=2 raw="2"
      body[3]: ReturnStatement[331,343]
        argument: Identifier[338,342] name="hits"
  body[3]: ExpressionStatement[346,367]
    expression: CallExpression[346,366]
      callee: MemberExpression[346,357]
        object: Identifier[346,353] name="console"
        property: Identifier[354,357] name="log"
      arguments: CallExpression[358,365]
        callee: Identifier[358,363] name="store"
  body[4]: ExpressionStatement[368,403]
    expression: UnaryExpression[368,402] prefix operator="delete"
      argument: MemberExpression[375,402]
        object: MemberExpression[375,391]
          object: Identifier[375,381] name="Object"
          property: Identifier[382,391] name="prototype"
        property: Identifier[392,402] name="polyfilled"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
Object.defineProperty(
  Object.prototype,
  "polyfilled",
  {
    set() {
      hits++;
    },
    configurable: true,
  }
);
function store() {
  ({}).polyfilled = 1;
  var fresh = {};
  fresh.polyfilled = 2;
  return hits;
}
console.log(store());
delete Object.prototype.polyfilled;
```

## prints {"mode":"minify"}: code

```
var hits=0;Object.defineProperty(Object.prototype,"polyfilled",{set(){hits++},configurable:true});function store(){({}).polyfilled=1;var fresh={};fresh.polyfilled=2;return hits}console.log(store());delete Object.prototype.polyfilled;
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":{}}: code

```
var hits=0;Object.defineProperty(Object.prototype,"polyfilled",{set(){hits++},configurable:!0});function store(){({}).polyfilled=1;({}).polyfilled=2;return hits}console.log(store()),delete Object.prototype.polyfilled;
```

## prints {"mode":"minify","compress":{"pristineGlobals":false,"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var e=0;Object.defineProperty(Object.prototype,"polyfilled",{set(){e++},configurable:!0}),console.log(({}.polyfilled=1,{}.polyfilled=2,e)),delete Object.prototype.polyfilled;
```

## prints {"mode":"copy"}: code

```
// Under `pristineGlobals: false` a store on a fresh literal may run a setter
// a polyfill put on `Object.prototype`, so it stays.
var hits = 0;
Object.defineProperty(Object.prototype, "polyfilled", {
	set() {
		hits++;
	},
	configurable: true
});
function store() {
	({}).polyfilled = 1;
	var fresh = {};
	fresh.polyfilled = 2;
	return hits;
}
console.log(store());
delete Object.prototype.polyfilled;

```
