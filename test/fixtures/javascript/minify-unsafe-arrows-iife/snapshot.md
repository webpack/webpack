## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,16] )[16,17] {[18,19] var[32,35] name[36,37] ;[37,38] name[51,52] =[53,54] name[55,61] ;[61,62] name[75,76] ([76,77] string[77,83|78,82]="body" )[83,84] .[84,85] name[85,93] ([93,94] string[94,99|95,98]="foo" )[99,100] ;[100,101] }[110,111] )[111,112] ([112,113] name[113,119] )[119,120] ;[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body: ExpressionStatement[0,121]
    expression: CallExpression[0,120]
      callee: FunctionExpression[1,111]
        params: Identifier[10,16] name="jQuery"
        body: BlockStatement[18,111]
          body[0]: VariableDeclaration[32,38] kind="var"
            declarations: VariableDeclarator[36,37]
              id: Identifier[36,37] name="$"
          body[1]: ExpressionStatement[51,62]
            expression: AssignmentExpression[51,61] operator="="
              left: Identifier[51,52] name="$"
              right: Identifier[55,61] name="jQuery"
          body[2]: ExpressionStatement[75,101]
            expression: CallExpression[75,100]
              callee: MemberExpression[75,93]
                object: CallExpression[75,84]
                  callee: Identifier[75,76] name="$"
                  arguments: Literal[77,83] value="body" raw="\"body\""
                property: Identifier[85,93] name="addClass"
              arguments: Literal[94,99] value="foo" raw="\"foo\""
      arguments: Identifier[113,119] name="jQuery"
```

## prints {"mode":"beautify"}: code

```
(
  function (jQuery) {
    var $;
    $ = jQuery;
    $("body").addClass("foo");
  }
)(jQuery);
```

## prints {"mode":"minify"}: code

```
(function(jQuery){var $;$=jQuery;$("body").addClass("foo")})(jQuery);
```

## prints {"mode":"minify","compress":{"defaults":false,"unsafe_arrows":true,"collapse_vars":true,"ecma":2015,"unused":true},"mangle":false}: code

```
(jQuery=>{jQuery("body").addClass("foo")})(jQuery);
```

## prints {"mode":"copy"}: code

```
(function(jQuery) {
            var $;
            $ = jQuery;
            $("body").addClass("foo");
        })(jQuery);

```
