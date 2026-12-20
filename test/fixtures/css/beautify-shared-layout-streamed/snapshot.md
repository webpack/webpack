## tokenizes: tokens

```
length 1731711, sha256 6ed9643fcee073bd
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] comment[11,24|13,22|11,13]/* whitespace[24,25] delim[25,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespac
…
4963] number[174963,174966]number right-parenthesis[174966,174967] right-curly-bracket[174967,174968] comment[174968,174978|174970,174976|174968,174970]/* right-curly-bracket[174978,174979] end=174979
```

## parses: tree

```
length 3123387, sha256 455ffa44e6c81571
Stylesheet[0,174979]
  rules: AtRule[0,174979] name="media" name[1,6] block[10,174979]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[25,
…
        value[4]: Number[174961,174962] value=0 integer value[174961,174962]
          value[5]: Comma[174962,174963] value=","
          value[6]: Number[174963,174966] value=0.3 value[174963,174966]
```

## prints {"mode":"beautify"}: code

```
length 247230, sha256 ff07c000eb38c3e2
@media all {
  /* heading */
  .a {
    /* before */
    color: red; /* after */

    /* next */
    background: white;
  }
  /* between */
  .b /* selector */,.c {
    color: rgb(0, /* channel */ 0, 
…
 /* item 3997 */
  .n3997 {
    color: rgba(0, 0, 0, 0.3);
  } /* item 3998 */
  .n3998 {
    color: rgba(0, 0, 0, 0.3);
  } /* item 3999 */
  .n3999 {
    color: rgba(0, 0, 0, 0.3);
  } /* last */
}

```

## prints {"mode":"minify"}: code

```
length 27410, sha256 9f31ac9af4367cee
@media all{.a{color:red;background:#fff}.b,.c{color:#000}.boundaries{color:red;--value:red;--empty:}.names{color:red;--value:blue}.important{color:red!important}.custom-important{--value:red!important
…
73,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:#0000004d}}/*! license */
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
length 247302, sha256 1460bcfce7909931
@media all {
  /* heading */
  .a {
    /* before */
    color: red; /* after */

    /* next */
    background: white;
  }
  /* between */
  .b /* selector */,.c {
    color: rgb(0, /* channel */ 0, 
…
 /* item 3997 */
  .n3997 {
    color: rgba(0, 0, 0, 0.3);
  } /* item 3998 */
  .n3998 {
    color: rgba(0, 0, 0, 0.3);
  } /* item 3999 */
  .n3999 {
    color: rgba(0, 0, 0, 0.3);
  } /* last */
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
length 247174, sha256 4cfaea20ea6be10f
@media all {
  /* heading */
  .a {
    /* before */
    color: red; /* after */

    /* next */
    background: white;
  }
  /* between */
  .b /* selector */,.c {
    color: rgb(0, /* channel */ 0, 
…
 /* item 3997 */
  .n3997 {
    color: rgba(0, 0, 0, 0.3);
  } /* item 3998 */
  .n3998 {
    color: rgba(0, 0, 0, 0.3);
  } /* item 3999 */
  .n3999 {
    color: rgba(0, 0, 0, 0.3);
  } /* last */
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
length 279628, sha256 23d0837aa6e4795d
@media all {
    /* heading */
    .a {
        /* before */
        color: red; /* after */

        /* next */
        background: white;
    }
    /* between */
    .b /* selector */,.c {
        c
…
997 {
        color: rgba(0, 0, 0, 0.3);
    } /* item 3998 */
    .n3998 {
        color: rgba(0, 0, 0, 0.3);
    } /* item 3999 */
    .n3999 {
        color: rgba(0, 0, 0, 0.3);
    } /* last */
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
length 183862, sha256 46a98b1266294026
@media all {
  .a {
    color: red;
    background: white;
  }
  .b,
  .c {
    color: rgb(0, 0, 0);
  }
  .empty {
  }
  .boundaries {
    color: red;
    --value: red;
    --empty: ;
  }
  .names {

…
 0, 0.3);
  }
  .n3996 {
    color: rgba(0, 0, 0, 0.3);
  }
  .n3997 {
    color: rgba(0, 0, 0, 0.3);
  }
  .n3998 {
    color: rgba(0, 0, 0, 0.3);
  }
  .n3999 {
    color: rgba(0, 0, 0, 0.3);
  }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
length 27410, sha256 9f31ac9af4367cee
@media all{.a{color:red;background:#fff}.b,.c{color:#000}.boundaries{color:red;--value:red;--empty:}.names{color:red;--value:blue}.important{color:red!important}.custom-important{--value:red!important
…
73,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:#0000004d}}/*! license */
```

## prints {"mode":"copy"}: code

```
length 174979, sha256 7fa395f1e832ea59
@media all{/* heading */
.a { /* before */ color:red; /* after */

/* next */ background:white;
}
/* between */
.b /* selector */,.c { color:rgb(0,/* channel */0,0); }
.empty { /* only */ }
.boundarie
…
a(0,0,0,0.3)}/* item 3996 */.n3996{color:rgba(0,0,0,0.3)}/* item 3997 */.n3997{color:rgba(0,0,0,0.3)}/* item 3998 */.n3998{color:rgba(0,0,0,0.3)}/* item 3999 */.n3999{color:rgba(0,0,0,0.3)}/* last */}
```
