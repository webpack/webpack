## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,25] =[26,27] {[28,29] name[31,34] name[35,41] ([41,42] )[42,43] {[44,45] name[48,55] .[55,56] name[56,59] ([59,60] string[60,78|61,77]="prototype getter" )[78,79] ;[79,80] return[83,89] num[90,91] ;[91,92] }[94,95] }[96,97] ;[97,98] comment[99,145|101,143|99,101]/* function[146,154] name[155,158] ([158,159] )[159,160] {[161,162] name[164,171] .[171,172] name[172,175] ([175,176] string[176,181|177,180]="key" )[181,182] ;[182,183] return[185,191] string[192,200|193,199]="answer" ;[200,201] }[202,203] [[204,205] num[205,206] ,[206,207] num[208,209] ][209,210] [[210,211] name[211,214] ([214,215] )[215,216] ][216,217] ;[217,218] end=219
```

## parses: tree

```
Program[0,219] sourceType="module"
  body[0]: ExpressionStatement[0,98]
    expression: AssignmentExpression[0,97] operator="="
      left: MemberExpression[0,25]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,25] name="__proto__"
      right: ObjectExpression[28,97]
        properties: Property[31,95] kind="get"
          key: Identifier[35,41] name="answer"
          value: FunctionExpression[41,95]
            body: BlockStatement[44,95]
              body[0]: ExpressionStatement[48,80]
                expression: CallExpression[48,79]
                  callee: MemberExpression[48,59]
                    object: Identifier[48,55] name="console"
                    property: Identifier[56,59] name="log"
                  arguments: Literal[60,78] value="prototype getter" raw="\"prototype getter\""
              body[1]: ReturnStatement[83,92]
                argument: Literal[90,91] value=1 raw="1"
  body[1]: FunctionDeclaration[146,203]
    id: Identifier[155,158] name="key"
    body: BlockStatement[161,203]
      body[0]: ExpressionStatement[164,183]
        expression: CallExpression[164,182]
          callee: MemberExpression[164,175]
            object: Identifier[164,171] name="console"
            property: Identifier[172,175] name="log"
          arguments: Literal[176,181] value="key" raw="\"key\""
      body[1]: ReturnStatement[185,201]
        argument: Literal[192,200] value="answer" raw="\"answer\""
  body[2]: ExpressionStatement[204,218]
    expression: MemberExpression[204,217] computed
      object: ArrayExpression[204,210]
        elements[0]: Literal[205,206] value=1 raw="1"
        elements[1]: Literal[208,209] value=2 raw="2"
      property: CallExpression[211,216]
        callee: Identifier[211,214] name="key"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.__proto__ =
  {
    get answer() {
      console.log("prototype getter");
      return 1;
    }
  };
function key() {
  console.log("key");
  return "answer";
}
[1, 2][key()];
```

## prints {"mode":"minify"}: code

```
Array.prototype.__proto__={get answer(){console.log("prototype getter");return 1}};function key(){console.log("key");return"answer"}[1,2][key()];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.__proto__={get answer(){return console.log("prototype getter"),1}};function key(){console.log("key");return"answer"}[1,2][key()];
```

## prints {"mode":"minify","compress":{"pureGetters":false},"mangle":false}: code

```
Array.prototype.__proto__={get answer(){return console.log("prototype getter"),1}};function key(){console.log("key");return"answer"}[1,2][key()];
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
Array.prototype.__proto__={get answer(){return console.log("prototype getter"),1}};function key(){console.log("key");return"answer"}[1,2][key()];
```

## prints {"mode":"copy"}: code

```
Array.prototype.__proto__ = {
	get answer() {
		console.log("prototype getter");
		return 1;
	}
};
/**
 * @returns {string} the inherited key
 */
function key() {
	console.log("key");
	return "answer";
}
[1, 2][key()];

```
