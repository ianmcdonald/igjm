/* IGJM / SOFTLOCK */

window.addEventListener('load', () => {

    let docBody = document.querySelector('body')

    // Info overlay
    let infoBtn = document.querySelector('.info-btn')
    let infoCls = document.querySelector('.info-close')
    let sayHi   = document.querySelector('.say-hi')

    infoBtn.addEventListener('click', () => {
        docBody.classList.add('info-active')
        printContact()
    })

    infoCls.addEventListener('click', () => {
        docBody.classList.remove('info-active')
    })

    function printContact() {
        let _contact = '49474a4d' + '\x40' + 'gmail' + '.' + 'com'
        let _mail = 'mailto:' + _contact
        sayHi.textContent = _contact
        sayHi.setAttribute('href', _mail)
    }



    // Contents overlay
    let contentsBtn = document.querySelector('.contents-btn')
    let contentsCls = document.querySelector('.contents-close')
    let contentsNum = document.querySelectorAll('.nums > a')

    for (let i = 0; i < contentsNum.length; i++) {
        contentsNum[i].addEventListener('click', () => {
            docBody.classList.remove('contents-active')
        })
    }

    contentsBtn.addEventListener('click', () => {
        docBody.classList.add('contents-active')
    })

    contentsCls.addEventListener('click', () => {
        docBody.classList.remove('contents-active')
    })

});
