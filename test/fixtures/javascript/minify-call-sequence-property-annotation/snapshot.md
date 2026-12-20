## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] {[15,16] comment[29,50|31,48|29,31]/* name[50,58] :[58,59] string[60,71|61,70]="ppppppppp" ,[71,72] name[85,86] :[86,87] string[88,91|89,90]="o" ,[91,92] }[101,102] string[112,122|113,121]="someprop" in[123,125] name[126,132] ;[132,133] comment[142,154|144,152|142,144]/* string[154,164|155,163]="someprop" in[165,167] name[168,174] ;[174,175] name[184,190] .[190,191] name[191,205] ([205,206] string[206,216|207,215]="someprop" )[216,217] ;[217,218] name[227,233] .[233,234] name[234,248] ([248,249] comment[249,261|251,259|249,251]/* string[261,271|262,270]="someprop" )[271,272] ;[272,273] name[283,290] .[290,291] name[291,294] ([294,295] name[295,301] .[301,302] name[302,308] ([308,309] name[309,315] )[315,316] )[316,317] ;[317,318] end=319
```

## parses: tree

```
Program[0,319] sourceType="module"
  body[0]: VariableDeclaration[0,102] kind="const"
    declarations: VariableDeclarator[6,102]
      id: Identifier[6,12] name="object"
      init: ObjectExpression[15,102]
        properties[0]: Property[50,71] kind="init"
          key: Identifier[50,58] name="someprop"
          value: Literal[60,71] value="ppppppppp" raw="\"ppppppppp\""
        properties[1]: Property[85,91] kind="init"
          key: Identifier[85,86] name="o"
          value: Literal[88,91] value="o" raw="'o'"
  body[1]: ExpressionStatement[112,133]
    expression: BinaryExpression[112,132] operator="in"
      left: Literal[112,122] value="someprop" raw="\"someprop\""
      right: Identifier[126,132] name="object"
  body[2]: ExpressionStatement[154,175]
    expression: BinaryExpression[154,174] operator="in"
      left: Literal[154,164] value="someprop" raw="\"someprop\""
      right: Identifier[168,174] name="object"
  body[3]: ExpressionStatement[184,218]
    expression: CallExpression[184,217]
      callee: MemberExpression[184,205]
        object: Identifier[184,190] name="object"
        property: Identifier[191,205] name="hasOwnProperty"
      arguments: Literal[206,216] value="someprop" raw="\"someprop\""
  body[4]: ExpressionStatement[227,273]
    expression: CallExpression[227,272]
      callee: MemberExpression[227,248]
        object: Identifier[227,233] name="object"
        property: Identifier[234,248] name="hasOwnProperty"
      arguments: Literal[261,271] value="someprop" raw="\"someprop\""
  body[5]: ExpressionStatement[283,318]
    expression: CallExpression[283,317]
      callee: MemberExpression[283,294]
        object: Identifier[283,290] name="console"
        property: Identifier[291,294] name="log"
      arguments: CallExpression[295,316]
        callee: MemberExpression[295,308]
          object: Identifier[295,301] name="Object"
          property: Identifier[302,308] name="values"
        arguments: Identifier[309,315] name="object"
```

## prints {"mode":"beautify"}: code

```
const object = {
  someprop: "ppppppppp",
  o: "o",
};

"someprop" in object;
"someprop" in object;
object.hasOwnProperty("someprop");
object.hasOwnProperty("someprop");

console.log(Object.values(object));
```

## prints {"mode":"minify"}: code

```
const object={someprop:"ppppppppp",o:"o"};"someprop"in object;"someprop"in object;object.hasOwnProperty("someprop");object.hasOwnProperty("someprop");console.log(Object.values(object));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
const object={someprop:`ppppppppp`,o:`o`};`someprop`in object,`someprop`in object,object.hasOwnProperty(`someprop`),object.hasOwnProperty(`someprop`),console.log(Object.values(object));
```

## prints {"mode":"copy"}: code

```
const object = {
            /**@__MANGLE_PROP__*/someprop: "ppppppppp",
            o: 'o',
        }

        "someprop" in object;
        /*@__KEY__*/"someprop" in object;
        object.hasOwnProperty("someprop");
        object.hasOwnProperty(/*@__KEY__*/"someprop");

        console.log(Object.values(object));

```
