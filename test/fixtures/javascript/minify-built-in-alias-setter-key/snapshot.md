## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] string[16,28|17,27]="use strict" ;[28,29] comment[31,103|33,103|31,33]// comment[105,128|107,128|105,107]// const[130,135] name[136,147] =[148,149] name[150,156] .[156,157] name[157,166] ;[166,167] name[169,180] .[180,181] name[181,191] =[192,193] string[194,205|195,204]="inherited" ;[205,206] const[208,213] name[214,218] =[219,220] {[221,222] }[222,223] .[223,224] name[224,234] ;[234,235] delete[237,243] name[244,255] .[255,256] name[256,266] ;[266,267] name[269,276] .[276,277] name[277,280] ([280,281] name[281,285] )[285,286] ;[286,287] }[288,289] )[289,290] ([290,291] )[291,292] ;[292,293] end=294
```

## parses: tree

```
Program[0,294] sourceType="module"
  body: ExpressionStatement[0,293]
    expression: CallExpression[0,292]
      callee: FunctionExpression[1,289]
        body: BlockStatement[13,289]
          body[0]: ExpressionStatement[16,29] directive="use strict"
            expression: Literal[16,28] value="use strict" raw="\"use strict\""
          body[1]: VariableDeclaration[130,167] kind="const"
            declarations: VariableDeclarator[136,166]
              id: Identifier[136,147] name="objectProto"
              init: MemberExpression[150,166]
                object: Identifier[150,156] name="Object"
                property: Identifier[157,166] name="prototype"
          body[2]: ExpressionStatement[169,206]
            expression: AssignmentExpression[169,205] operator="="
              left: MemberExpression[169,191]
                object: Identifier[169,180] name="objectProto"
                property: Identifier[181,191] name="minifyNote"
              right: Literal[194,205] value="inherited" raw="\"inherited\""
          body[3]: VariableDeclaration[208,235] kind="const"
            declarations: VariableDeclarator[214,234]
              id: Identifier[214,218] name="note"
              init: MemberExpression[221,234]
                object: ObjectExpression[221,223]
                property: Identifier[224,234] name="minifyNote"
          body[4]: ExpressionStatement[237,267]
            expression: UnaryExpression[237,266] prefix operator="delete"
              argument: MemberExpression[244,266]
                object: Identifier[244,255] name="objectProto"
                property: Identifier[256,266] name="minifyNote"
          body[5]: ExpressionStatement[269,287]
            expression: CallExpression[269,286]
              callee: MemberExpression[269,280]
                object: Identifier[269,276] name="console"
                property: Identifier[277,280] name="log"
              arguments: Identifier[281,285] name="note"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    "use strict";
    const objectProto = Object.prototype;
    objectProto.minifyNote = "inherited";
    const note = {}.minifyNote;
    delete objectProto.minifyNote;
    console.log(note);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){"use strict";const objectProto=Object.prototype;objectProto.minifyNote="inherited";const note={}.minifyNote;delete objectProto.minifyNote;console.log(note)})();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){"use strict";let objectProto=Object.prototype;objectProto.minifyNote="inherited";let note={}.minifyNote;delete objectProto.minifyNote,console.log(note)}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
!function(){"use strict";let t=Object.prototype;t.minifyNote="inherited";let e={}.minifyNote;delete t.minifyNote,console.log(e)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	"use strict";
	// A key written through a local holding `Object.prototype` is read back
	// from a plain object.
	const objectProto = Object.prototype;
	objectProto.minifyNote = "inherited";
	const note = {}.minifyNote;
	delete objectProto.minifyNote;
	console.log(note);
})();

```
